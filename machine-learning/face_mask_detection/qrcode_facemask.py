# USAGE
# python3 detect_mask_webcam.py

from ast import Continue
from re import T
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from tensorflow.keras.preprocessing.image import img_to_array
from tensorflow.keras.models import load_model
import qrreader, qrdecoder, qrvalidator
from imutils.video import VideoStream
import numpy as np
import argparse
import time
import cv2
import os
import requests 
from requests.structures import CaseInsensitiveDict
import json
from datetime import datetime
from random import randint

#Temperature Library
#import time,board,busio
#import numpy as np
#import adafruit_mlx90640

#Buzzer Library
#import RPi.GPIO as GPIO
buzzerPin = 13 # define the buzzerPin

SPEED = 1

TONES = {"e6": 1047, "b4":494, "eb5": 622}

#List of tones with name and 1/duration
Pass_Tone = [["e6", 5]] 
Fail_Tone = [["b4", 5]]
Error_Tone = [["eb5", 7], ["p", 10],["eb5", 7]]

#Servo Pin
servoPin = 12 # define the servoPin

## GLOBAL ARRAY FOR SYSTEM PARAMETERS 
## FILLED WITH SOME DEFAULT VALUES 
systemParameters = {
	"baseUrl": "https://quickpass-ottawa-api.azurewebsites.net/v1/",
	"jwt": "None",
	"last-parameter-request-time": None,
	"temperature-threshhold": 37.0,
	"face-mask-detection-enable": 'true', 
	"temperature-reading-enable": 'true', 
	"logging-enable": 'true', 
	"statistics-enable": 'true',  	
	"qrcode-enable": 'true'  
}

def detect_and_predict_mask(frame, faceNet, maskNet):
	# grab dimensions of the frame and construct a blob
	(h, w) = frame.shape[:2]
	blob = cv2.dnn.blobFromImage(frame, 1.0, (300, 300), (104.0, 177.0, 123.0))

	# pass the blob through the network and obtain the face detections
	faceNet.setInput(blob)
	detections = faceNet.forward()

	# initialize our list of faces, their corresponding locations, and the list of predictions from our face mask network
	faces = []
	locs = []
	preds = []

	# loop over the detections
	for i in range(0, detections.shape[2]):
		# extract the confidence (i.e., probability) associated with the detection
		confidence = detections[0, 0, i, 2]

		# filter out weak detections by ensuring the confidence is greater than the minimum confidence
		if confidence > 0.5:
			# compute the (x, y)-coordinates of the bounding box for the object
			box = detections[0, 0, i, 3:7] * np.array([w, h, w, h])
			(startX, startY, endX, endY) = box.astype("int")

			# ensure the bounding boxes fall within the dimensions of the frame
			(startX, startY) = (max(0, startX), max(0, startY))
			(endX, endY) = (min(w - 1, endX), min(h - 1, endY))

			# extract the face ROI, convert it from BGR to RGB channel ordering, resize it to 224x224, and preprocess it
			face = frame[startY:endY, startX:endX]
			face = cv2.cvtColor(face, cv2.COLOR_BGR2RGB)
			face = cv2.resize(face, (224, 224))
			face = img_to_array(face)
			face = preprocess_input(face)

			# add the face and bounding boxes to their respective lists
			faces.append(face)
			locs.append((startX, startY, endX, endY))

	# make a predictions only if at least one face was detected
	if len(faces) > 0:
		# makes predictions on the list of faces
		faces = np.array(faces, dtype="float32")
		preds = maskNet.predict(faces, batch_size=32)

	# return a 2-tuple of the face locations and their corresponding locations
	return (locs, preds)


def mask_detection(start_camera = True):
	#Raspberry Pi display is 800x480
	global resolution_width, resolution_height, messageBackground_width, font
	resolution_width = 800 
	resolution_height = 480

	#Dynamic vaiables based on resolution
	messageBackground_width = int(resolution_height/5.9) #5.9 is the ratio of the background image

	#Message Information
	font = cv2.FONT_HERSHEY_COMPLEX

    ## System Parameter and web app init calls 
	getJWT()
	getSystemParameters()
	#createReport("System Startup", "The system has completed initialization successfully!", "Low")

	# construct the argument parser and parse the arguments
	ap = argparse.ArgumentParser()
	ap.add_argument("-f", "--face", type=str, default="face_detector", help="path to face detector model directory")
	ap.add_argument("-m", "--model", type=str, default="3000_model.model", help="path to trained face mask detector model")
	ap.add_argument("-t", "--temperature", type=float, default=float(systemParameters["temperature-threshhold"]), help="temperature threshold")
	args = vars(ap.parse_args())

	# load our serialized face detector model from disk
	print("[INFO] loading face detector model...")
	prototxtPath = os.path.sep.join([args["face"], "deploy.prototxt"])
	weightsPath = os.path.sep.join([args["face"], "res10_300x300_ssd_iter_140000.caffemodel"])
	faceNet = cv2.dnn.readNet(prototxtPath, weightsPath)

	# load the face mask detector model from disk
	print("[INFO] loading face mask detector model...")
	maskNet = load_model(args["model"])

	if start_camera == True:
		# initialize the video stream
		print("[INFO] starting video stream...")
		global vs
		vs = VideoStream(src=0).start()
		createReport("System Startup", "The system has completed initialization successfully!", "Low")



	# loop over the frames from the video stream
	#while time.time() < timeout_start + timeout:
	global runQR_code, runFace_mask, qrEnabled, maskEnabled
	checkSystemParameters()

	global gateOpen, gateStartTime
	gateOpen = False
	gateStartTime = 0
	while True:
		if (qrEnabled == False and maskEnabled == False):
			gateControl("open")
			while True:
				frame = vs.read()
				displayMessageonScreen(frame, 9) #Gate Open
				QuickPass = cv2.resize(frame, (resolution_width, resolution_height))
				cv2.imshow("QuickPass", QuickPass)
				key = cv2.waitKey(2)
				if  key == ord('q'):
					checkSystemParameters()
					break
		else:
			while runQR_code: #QR Code
				#print("QR Code Started")

				if (gateOpen == True and time.time() > gateStartTime + 5):
					gateOpen = False
					gateControl("close")
					print("Gate Closed")
				if(systemParameters["qrcode-enable"] != "true"):
					runFace_mask = True
					runQR_code = False
					print("Skipping QR Code Auth...")
					break

				global qr_data
				qr_data = None
				# grab the frame from the threaded video stream and resize it to have a maximum width of 400 pixels
				frame = vs.read()
				#frame = imutils.resize(frame, width=500)
				displayMessageonScreen(frame, 0) #Please show your QR Code
				#QR code detection
				im = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
				decodedObjects = qrreader.decode(im)

				for decodedObject in decodedObjects: 
					points = decodedObject.polygon
				
					# If the points do not form a quad, find convex hul
					if len(points) > 4 : 
						hull = cv2.convexHull(np.array([point for point in points], dtype=np.float32))
						hull = list(map(tuple, np.squeeze(hull)))
					else : 
						hull = points
					
					# Number of points in the convex hull
					n = len(hull)     
					# Draw the convext hull
					for j in range(0,n):
						cv2.line(frame, hull[j], hull[ (j+1) % n], (255,0,0), 3)

					x = decodedObject.rect.left
					y = decodedObject.rect.top

					a = decodedObject.data
				
					#cv2.destroyAllWindows()
					#return a
					#qr_data = str(qrreader.qr_reader(frame))
					qr_data = a
					#break
				if qr_data is not None:
					createStatistic("Entry-Attempt", "1")
					qr_data = str(qr_data)
					if qr_data == str(b'{"iss":"https://covid19.quebec.ca/PreuveVaccinaleApi/issuer","nbf":1642271329,"vc":{"@context":["https://www.w3.org/2018/credentials/v1"],"type":["https://smarthealth.cards#health-card","https://smarthealth.cards#covid19","https://smarthealth.cards#immunization"],"credentialSubject":{"fhirVersion":"4.0.1","fhirBundle":{"resourceType":"Bundle","type":"collection","entry":[{"fullUrl":"resource:0","resource":{"resourceType":"Patient","name":[{"family":"Ghostine","given":["Joshua"]}],"birthDate":"1997-07-12"}},{"fullUrl":"resource:1","resource":{"resourceType":"Immunization","status":"completed","vaccineCode":{"coding":[{"system":"http://hl7.org/fhir/sid/cvx","code":"208"},{"system":"http://snomed.info/sct","code":"28581000087106"}]},"manufacturer":{"identifier":{"system":"http://hl7.org/fhir/sid/mvx","value":"PFR"}},"patient":{"reference":"resource:0"},"occurrenceDateTime":"2021-05-16","lotNumber":"EW0199","meta":{"security":[{"system":"https://smarthealth.cards/ial","code":"IAL1.2"}]},"performer":[{"actor":{"display":"QC,Canada"}}]}}]}}}}') :
						print ("VACCINATION REQUIREMENT NOT MET")
						qr_data = None
						displayMessageonScreen(frame, 1) #Vacination Requirement not met
						createStatistic("QR-Doses-Not-Met", "1")
						Continue
						#return False
					
					if qr_data is not None and qr_data[:7] != "b'shc:/":
						qr_data = None 
						print("INVALID QR CODE")
						displayMessageonScreen(frame, 2) #Invalid QR Code
						createStatistic("Invalid-QR-Code", "1")
						Continue
						#quit()
					if qr_data is not None:
						d_data = qrdecoder.qr_decoder(qr_data)
						if qrvalidator.qr_validator(d_data) == False:
							qr_data = None
							displayMessageonScreen(frame, 1) #Vacination Requirement not met
							print ("VACCINATION REQUIREMENT NOT MET")
							createStatistic("QR-Doses-Not-Met", "1")
							Continue
							#return False
						if qr_data is not None and qrvalidator.qr_validator(d_data) == True:
							print ("FULLY VACCINATED")
							#mask_detection(False, cap) 
							#return True
							if (maskEnabled == True):
								runFace_mask = True
								runQR_code = False
								qr_data = None
								break
							else:
								temp_status, temp_value = checkTemperature(float(systemParameters["temperature-threshhold"]))
								if temp_status == True:
									print("Temperature is normal: Temperature is " + str(temp_value))
									displayMessageonScreen(frame, 5) #Gate Open
									## Sending to statistic endpoint
									createStatistic("Successful-Entry", "1")
									gateControl("open")
									gateOpen = True
									gateStartTime = time.time()
								else:
									print("Temperature is not normal: Temperature is " + str(temp_value))
									displayMessageonScreen(frame, 7) #Temperature requirement not met
									## Sending to statistic endpoint  
									createStatistic("Temperature-Failure", "1")
								qr_data = None
								continue

				QuickPass = cv2.resize(frame, (resolution_width, resolution_height))
				cv2.imshow("QuickPass", QuickPass)
				key = cv2.waitKey(2)
				if  key == ord('q'):
					checkSystemParameters()
					break

			finalvalue = []
			timeout = 25
			timeout_start = time.time()	
			while (runFace_mask and time.time() < timeout_start + timeout): #Face Mask
				#print("Face Mask Detection Started")
				# grab the frame from the threaded video stream and resize it to have a maximum width of 400 pixels
				frame = vs.read()

				displayMessageonScreen(frame, 3) #Please stand in front of the camera

				if (gateOpen == True and time.time() > gateStartTime + 5):
					gateOpen = False
					gateControl("close")
					print("Gate Closed")

				# detect faces in the frame and determine if they are wearing a face mask or not
				(locs, preds) = detect_and_predict_mask(frame, faceNet, maskNet)
				
				maxArea = 0	#Maximum Area of the face, Larger the area, closer the face is to the camera
				for i in range(len(locs)):
					area = (locs[i][2] - locs[i][0]) * (locs[i][3] - locs[i][1])
					if area > maxArea:
						maxArea = area
						
				#print("Max Area: ", maxArea)
				# loop over the detected face locations and their corresponding locations
				for (box, pred) in zip(locs, preds):
					# unpack the bounding box and predictions
					(startX, startY, endX, endY) = box
					(mask, withoutMask) = pred

					# determine the class label and color we'll use to draw the bounding box and text
					label = "Mask On" if mask > withoutMask else "Mask Off"
					color = (0, 255, 0) if label == "Mask On" else (0, 0, 255)

					currentArea = (endX - startX) * (endY - startY)
					if currentArea >= maxArea:
					# create a list called finalvalue, add true if mask, false if withoutMask, collect data over 1 second
						if label == "Mask On":
							print("Mask On")
							finalvalue.append(True)
						else:
							print("Mask Off")
							finalvalue.append(False)
							displayMessageonScreen(frame, 8) #Please wear a mask

						# display the label and bounding box rectangle on the output frame
						cv2.putText(frame, label, (startX, startY - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.7, color, 2)
						cv2.rectangle(frame, (startX, startY), (endX, endY), color, 2)
					
					#if there are at least 21 elements in a row in the list that are true, print true, otherwise print false
					if finalvalue[-4:].count(True) > 3:
						print("Mask is :", True)
						print(args["temperature"])
						temp_status, temp_value = checkTemperature(float(systemParameters["temperature-threshhold"]))
						if temp_status == True:
							print("Temperature is normal: Temperature is " + str(temp_value))
							if (qrEnabled == True):
								runFace_mask = False
								runQR_code = True
							else:
								runFace_mask = True
								runQR_code = False
								timeout_start = time.time()
							displayMessageonScreen(frame, 5) #Gate Open
							## Sending to statistic endpoint
							createStatistic("Successful-Entry", "1")
							gateControl("open")
							gateOpen = True
							gateStartTime = time.time()
							break
						else:
							print("Temperature is not normal: Temperature is " + str(temp_value))
							if (qrEnabled == True):
								runFace_mask = False
								runQR_code = True
							else:
								runFace_mask = True
								runQR_code = False
								timeout_start = time.time()
							displayMessageonScreen(frame, 7) #Temperature requirement not met
							## Sending to statistic endpoint  
							createStatistic("Temperature-Failure", "1")
							break
					elif time.time() > timeout_start + timeout:
						print("Mask is :", False)
						if (qrEnabled == True):
							runFace_mask = False
							runQR_code = True
						else:
							runFace_mask = True
							runQR_code = False
							timeout_start = time.time()	
						displayMessageonScreen(frame, 6) #Mask requirement not met
						## Sending to statisic endpoint 
						createStatistic("Mask-Failure", "1")
						break
						

				# show the output frame
				QuickPass = cv2.resize(frame, (resolution_width, resolution_height))
				cv2.imshow("QuickPass", QuickPass)
				key = cv2.waitKey(2)
				if  key == ord('q'):
					checkSystemParameters()
					break


			if start_camera == True:
				# do a bit of cleanup
				createReport("Shutdown","The QuickPass script has been shutdown", "Medium")
				#cv2.destroyAllWindows()
				#vs.stop()

def getAverageTemperature():
	'''Get the average temperature from the temperature sensor'''
	i2c = busio.I2C(board.SCL, board.SDA, frequency=400000) # setup I2C
	mlx = adafruit_mlx90640.MLX90640(i2c) # begin MLX90640 with I2C comm
	mlx.refresh_rate = adafruit_mlx90640.RefreshRate.REFRESH_2_HZ # set refresh rate
	
	frame = np.zeros((24*32,)) # setup array for storing all 768 temperatures
	while True:
		try:
			mlx.getFrame(frame) # read MLX temperatures into frame var
			#print("\nFrame Temperature : \n", frame) #Print all the values in the 24x32 matrix
			#Print the maxmimum and minimum values in the 24x32 matrix
			#print("Max Temperature : ", np.amax(frame))
			#print("Min Temperature : ", np.amin(frame))
			#average_temperature = np.average(frame)
			max_temperature = np.amax(frame)
			print(max_temperature)
			return max_temperature

		except ValueError:
			continue # if error, just read again


def checkTemperature(threshold):
	'''
	check temperature
	if temperature is higher than threshold , return false
	if temperature is lower or equal than threshold , return true
	'''
	if (systemParameters["temperature-reading-enable"] == 'false'):
		return True, 0.0
	else:
		global temperature
		temperature = getAverageTemperature()
		createStatistic("Recorded-Temp", temperature)
		print("Checking Temperature: Temperature is ", temperature, "Threshold is ", threshold)
		if temperature > threshold + 1:
			return False, temperature
		else:
			return True, temperature

def procress_messageColor(colour):
	'''
	Message are stored in a list and then passed to the display_message function
	'''
	if (colour == "red"):
		colour = (0,0,255)
	elif (colour == "green"):
		colour = (0,255,0)
	elif (colour == "white"):
		colour = (255,255,255)
	else:
		colour = (255,255,255)
	return colour

def get_optimal_font_scale(text, width):
	for scale in reversed(range(0, 60, 1)):
		textSize = cv2.getTextSize(text, fontFace=cv2.FONT_HERSHEY_COMPLEX, fontScale=scale/10, thickness=1)
		new_width = textSize[0][0]
		if (new_width <= width):
			#print(new_width)
			newfontsize = scale/10
			if (newfontsize > 1):
				newfontsize = 1
			return newfontsize
	return 1

def getCenterText(text, width, scale):
	textSize = cv2.getTextSize(text, fontFace=cv2.FONT_HERSHEY_COMPLEX, fontScale=scale, thickness=1)[0]
	newtextX = (width - textSize[0]) // 2
	return newtextX

def getMessageandColour(messageIndex):
	'''
	Message are stored in a list and then passed to the display_message function
	'''
	message = messageList[messageIndex]
	colour = procress_messageColor(messageColor[messageIndex])
	return message, colour

def displayMessageonScreen(frame, messageIndex):
	'''
	Display message on the screen
	'''
	#Message Information
	#print ("Before: ", message, colour)
	global last_write
	global last_message_index
	index = last_message_index

	if not ((last_message_index is 1 or 2 or 5 or 6 or 7) and (messageIndex not in [1, 2, 5, 6, 7]) and (time.time() < last_write + 3)):
		last_write = time.time()
		last_message_index = messageIndex
		index = messageIndex

	global buzzerActive, buzzerStarttime
	#print("BuzzerStartTime: ", buzzerStarttime)
	if (time.time() > buzzerStarttime + 2):
		#print("INTO THE BUZZ TIME")
		if (messageIndex == 2):
			#buzzerBeep("error")
			buzzerStarttime = time.time()
			print("Buzzer Beep -- ERROR")
		elif (messageIndex == 5):
			#buzzerBeep("pass")
			buzzerStarttime = time.time()
			print("Buzzer Beep -- PASS")
		elif (messageIndex == 1 or messageIndex == 4 or messageIndex == 6 or messageIndex == 7):
			#buzzerBeep("fail")
			buzzerStarttime = time.time()
			print("Buzzer Beep -- FAIL")


	message, new_colour = getMessageandColour(index)
	if messageIndex == 5 or index == 5:
		global c, f
		#c = round(getAverageTemperature(),1)
		#c = round(36.5,1)
		c = round(temperature,1)
		f = int((c * 1.8) + 32)
		print ("Temperature is ", c, "F is ", f)
		message = f"Gate Open. Your Temperature is {c} Celsius / {f} Fahrenheit \n Porte ouverte. Votre temperature est de {c} Celsius / {f} Fahrenheit"
	
	cv2.rectangle(frame,(0,0),(resolution_width,messageBackground_width),(0,0,0),-1)#Staic Background on the top
	for i, new_message in enumerate(message.split('\n')):
		#Message Information
		new_textSize = get_optimal_font_scale(new_message, int(resolution_width-200))
		#print("new_textSize: ", new_textSize)
		new_textX = getCenterText(new_message, int(resolution_width-150), new_textSize)
		if i == 1:
			new_textX = new_textX - 10
		new_textY = int(messageBackground_width/3) + i*int(messageBackground_width/2.8) #Smaller. bigger the gap between lines
		#cv2.putText(frame,message,(new_textX,int(messageBackground_width/2)),font,new_textSize,new_colour,1,cv2.LINE_AA)
		cv2.putText(frame,new_message,(new_textX,new_textY),font,new_textSize,new_colour,1,cv2.LINE_AA)

## Buzzer Functions
def setup(pinNumber):
	GPIO.setmode(GPIO.BCM) # Numbers GPIOs by physical location
	GPIO.setup(pinNumber, GPIO.OUT) # Set buzzerPin's mode is output
	GPIO.setwarnings(False) #Disable the warning
	
def buzzerBeep(status):
	if status == "pass":
		numberofBeeps = 1
	elif status == "fail":
		numberofBeeps = 2
	elif status == "error":
		numberofBeeps = 3
	else:
		numberofBeeps = 3

	bz = Buzzer(buzzerPin, active_high=True, initial_value=False)
	on_time = 0.3
	off_time = 0.1
	bz.beep(on_time, off_time, numberofBeeps, True) #Set to True to run multi thread, false to run single thread (Return once finished beep)


##Servo Functions
def gateControl(status):
	if status == "open":
		angle = 180.0
	else:
		angle = 0.0
	#setup(servoPin)
	try:
		#servo = GPIO.PWM(servoPin, 50)
		#servo.start(0)
		#servo.ChangeDutyCycle(2+(angle/18))
		#time.sleep(0.5)
		#servo.changeDutyCycle(0)
		print("Gate is ", status)
	finally:
		#servo.stop()
		#GPIO.cleanup()
		pass

##Endpoint Functions 

## Helper function to obtain json web token used to auth requests
def getJWT():
	# getting token to use for future requests 
	payload = {
		'username' : 'admin',
		'password' : '12345'
	}
	response = requests.post(url=systemParameters.get("baseUrl")+"auth/login", json=payload)
	authtoken = response.json().get('token')
	systemParameters["jwt"] = authtoken

## Helper function to obtain json web token used to auth requests
def getSystemParameters():
	headers = CaseInsensitiveDict()
	headers["Accept"] = "application/json"
	headers["token"] = 'Bearer {}'.format(systemParameters["jwt"])

	response = requests.get(systemParameters.get("baseUrl")+"system-parameters", headers=headers)
	jsonResponse = response.json()
	print(jsonResponse)
	for jsonData in jsonResponse['systemparameter']:
		print(jsonData)
		parameterName = jsonData.get('parameterName')
		parameterValue = jsonData.get('parameterValue')
		systemParameters[parameterName] = parameterValue

def createReport(type, message, severity):
	headers = CaseInsensitiveDict()
	headers["Accept"] = "application/json"
	headers["token"] = 'Bearer {}'.format(systemParameters["jwt"])
	payload = {
		"type": type,
		"message": message,
		"severity":severity
		}
	response = requests.post(systemParameters.get("baseUrl")+"reports", json=payload, headers=headers)

def createStatistic(type, message):
	headers = CaseInsensitiveDict()
	headers["Accept"] = "application/json"
	headers["token"] = 'Bearer {}'.format(systemParameters["jwt"])
	payload = {
    	"statisticType": type,
    	"value": message,
		}
	response = requests.post(systemParameters.get("baseUrl")+"statistics", json=payload, headers=headers)

def checkSystemParameters():
	if systemParameters.get("jwt") == None:
		getJWT()
	else:
		print("CHECKING SYSTEM PARAMETERS")
		getSystemParameters()
		global runQR_code, runFace_mask, qrEnabled, maskEnabled
		runQR_code = True
		runFace_mask = False 
		if (systemParameters["qrcode-enable"] == 'true'):
			qrEnabled = True
		else:
			qrEnabled = False
			runQR_code = False
			runFace_mask = True
		if (systemParameters["face-mask-detection-enable"] == 'true'):
			maskEnabled = True
		else:
			maskEnabled = False 
			runFace_mask = False
c = 32
f = int((c * 1.8) + 32)

global messageList, messageDisplay, messageColor
messageList = ["Please show your Proof of Vaccination QR Code \n Veuillez montrer votre preuve de vaccination Code QR", "Vaccination Requirement not met \n Obligation de vaccination non respectee", "Invalid QR Code \n Code QR invalide", "Please stand in front of the camera \n Veuillez vous placer devant la camera", "Please wear a mask to pass \n Veuillez porter un masque pour passer", "Test PASS", "Mask Requirement not met \n L'exigence du masque n'est pas respectee", "Temperature Requirement not met.\n L'exigence de temperature n'est pas satisfaite.","Please wear a mask \n Veuillez porter un masque", "Gate Open \n Porte ouverte"]
messageColor = ["white", "red", "red", "white", "red", "green", "red", "red", "white", "green"]
#messageDisplay = [True, False, False, False, False, False, False, False]

last_message_index = 0
last_write = time.time()

buzzerActive = False
#buzzerStarttime = time.time()
buzzerStarttime = 0
if __name__ == "__main__":
	'''
	try:
		mask_detection()
	except KeyboardInterrupt:
		print("User - Keyboard Interrupt")
		createReport("Shutdown","The QuickPass script has been shutdown", "Medium")
		gateControl("close")
	except Exception as e:
		print("Error is:", str((e)))
		createReport("Shutdown on Error","The QuickPass script has been shutdown due to: {}".format(str((e))), "High")
		gateControl("close")
	'''
	mask_detection()