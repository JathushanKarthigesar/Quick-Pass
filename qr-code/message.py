import numpy as np
import cv2
import time
from imutils.video import VideoStream
from datetime import datetime

#Open Camera
capture = VideoStream(0).start()
global test_temperture
test_temperture = 37

#Message Function
def display_message(messageIndex):
    #Raspberry Pi display is 800x480
    global resolution_width, resolution_height, messageBackground_width, font
    resolution_width = 800 
    resolution_height = 480

    #Dynamic vaiables based on resolution
    messageBackground_width = int(resolution_height/5.9) #5.9 is the ratio of the background image

    #Message Information
    font = cv2.FONT_HERSHEY_COMPLEX

    while True:
        if resetMessage == True:
            resetMessageDisplay()
        #startTime = time.time()
        frame = capture.read()
        
        
        displayMessageonScreen(frame, messageIndex)

        raspberry_resolution = cv2.resize(frame, (resolution_width, resolution_height))
        cv2.imshow("Raspberry Pi Resolution", raspberry_resolution)
        #endTime = time.time()
        #if time > 5 seconds, then reset the message
        #time1 = time1 + (endTime - startTime)
        #if time1 > 5:
            #resetMessageDisplay()
            #break
        k = cv2.waitKey(5)
        if  k == ord('q'):
            break

def displayMessageonScreen(frame, messageIndex):
    '''
    Display message on the screen
    '''
    #Message Information
    #print ("Before: ", message, colour)
    message, new_colour = getMessageandColour(messageIndex)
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

c = test_temperture
f = int((test_temperture * 1.8) + 32)
print(f"Gate Open. Your Temperature is {c} Celsius / {f} Fahrenheit")

global messageList, messageDisplay, messageColor, resetMessage
resetMessage = False
messageList = ["Please show your Proof of Vaccination QR Code \n Veuillez montrer votre preuve de vaccination Code QR", "Vaccination Requirement not met \n Obligation de vaccination non respectee", "Invalid QR Code \n Code QR invalide", "Please stand in front of the camera \n Veuillez vous placer devant la camera", "Please wear a mask to pass \n Veuillez porter un masque pour passer", f"Gate Open. Your Temperature is {c} Celsius / {f} Fahrenheit \n Porte ouverte. Votre temperature est de {c} Celsius / {f} Fahrenheit", "Mask Requirement not met \n L'exigence du masque n'est pas respectee", "Temperature Requirement not met.\n L'exigence de temperature n'est pas satisfaite.","Please wear a mask \n Veuillez porter un masque"]
messageColor = ["white", "red", "red", "white", "red", "green", "red", "red", "white"]
messageDisplay = [True, False, False, False, False, False, False, False]

def return_message():
    '''
    Return the message based on messageDisplay array
    '''
    for i, message in enumerate(messageDisplay):
        if message == True:
            return message[i]

def resetMessageDisplay():
    '''
    Reset the messageDisplay array to False
    '''
    for i, message in enumerate(messageDisplay):
        messageDisplay[i] = False
    messageDisplay[0] = True

def set_message(messageIndex):
    '''
    Set the messageDisplay array to True
    '''
    messageDisplay[messageIndex] = True

def getMessageandColour(messageIndex):
	'''
	Message are stored in a list and then passed to the display_message function
	'''
	message = messageList[messageIndex]
	colour = procress_messageColor(messageColor[messageIndex])
	return message, colour

#Test cases
def Test():
    display_message(0)
    display_message(1)
    display_message(2)
    display_message(3)
    display_message(4)
    display_message(5)
    display_message(6)
    display_message(7)
    display_message(8)
    #display_message(message[1], "red")
    #display_message(message[2], "red")
    #display_message(message[3], "white")
    #display_message(message[4], "red")
    #display_message(message[5], "green")
    #display_message(message[6], "red")
    #display_message(message[7], "red")


    
    

Test()

cv2.destroyAllWindows()
