#!/usr/bin/python3

import RPi.GPIO as GPIO
import time

buzzerPin = 13 # define the buzzerPin

SPEED = 1

TONES = {"e6": 1047, "b4":494, "eb5": 622}

#List of tones with name and 1/duration
Pass_Tone = [["e6", 5]] 
Fail_Tone = [["b4", 5]]
Error_Tone = [["eb5", 7], ["p", 10],["eb5", 7]]

def setup():
    GPIO.setmode(GPIO.BCM) # Numbers GPIOs by physical location
    GPIO.setup(buzzerPin, GPIO.OUT) # Set buzzerPin's mode is output
    GPIO.setwarnings(False) #Disable the warning
    
def playTone(p, tone):
    # calculate duration based on speed and tone-length
    duration = (1./(tone[1]*0.25*SPEED))
    if tone[0] == "p":
        #time.sleep(duration)
        startTime = time.time()
        while time.time() - startTime < duration:
            pass
    else:
        frequency = TONES[tone[0]]
        p.ChangeFrequency(frequency)
        p.start(0.5)
        #time.sleep(duration)
        startTime = time.time()
        while time.time() - startTime < duration:
            pass
        p.stop()
        
def runPassTone():
    p = GPIO.PWM(buzzerPin, 440)
    p.start(0.5)
    for t in Pass_Tone:
        playTone(p, t)
   
    
def runFailTone():
    p = GPIO.PWM(buzzerPin, 440)
    p.start(0.5)
    for t in Fail_Tone:
        playTone(p, t)
    
def runErrorTone():
    p = GPIO.PWM(buzzerPin, 440)
    p.start(0.5)
    for t in Error_Tone:
        playTone(p, t)  
    
def run():
    print("Pass Tone")
    runPassTone()
    time.sleep(1)
    print("Fail Tone")
    runFailTone()
    time.sleep(1)
    print("Error Tone")
    runErrorTone()

    
def destroy():
    GPIO.output(buzzerPin, GPIO.HIGH)
    GPIO.cleanup()

if __name__ == '__main__':
    setup()
    try:
        run()
        GPIO.cleanup()
    except KeyboardInterrupt:
        destroy()
        

#for i in range (10):
    #GPIO.output(buzzerPin, GPIO.HIGH) # Set buzzerPin high(+3.3V) to on the beep
    #time.sleep(0.5) # Delay a little bit
    #print("ON")
    #GPIO.output(buzzerPin, GPIO.LOW) # Set buzzerPin low(0V) to off the beep
    #time.sleep(0.5) # Delay a little bit
    #print("OFF")
