# Import libraries
import RPi.GPIO as GPIO
import time

servoPin = 12 # define the servoPin
# Set GPIO numbering mode
GPIO.setmode(GPIO.BCM) # Numbers GPIOs by physical location
GPIO.setwarnings(False) #Disable the warning
# Set pin 12 as an output, and define as servo1 as PWM pin
GPIO.setup(servoPin,GPIO.OUT)
servo1 = GPIO.PWM(servoPin,50) # pin 12 for servo1, pulse 50Hz

# Start PWM running, with value of 0 (pulse off)
servo1.start(0)

# Loop to allow user to set servo angle. Try/finally allows exit
# with execution of servo.stop and GPIO cleanup when user pressed Ctrl-C

try:
    while True:
        #Ask user for angle and turn servo to it
        #180 turn counter-clockwise, 0 turn clockwise (sleep 0.5)
        #150 turn counter-clockwise, 0 turn clockwise 90 degree(sleep 0.1)
        angle = float(input('Enter angle between 0 & 180: '))
        servo1.ChangeDutyCycle(2+(angle/18))
        time.sleep(0.1)
        servo1.ChangeDutyCycle(0)

finally:
    #Clean things up at the end
    servo1.stop()
    GPIO.cleanup()
    print("Goodbye!")
