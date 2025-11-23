from gpiozero import Buzzer
import time

buzzerPin = 13 # define the buzzerPin


def buzzerBeep(numberofBeeps):
    bz = Buzzer(buzzerPin, active_high=True, initial_value=False)
    on_time = 0.3
    off_time = 0.1
    bz.beep(on_time, off_time, numberofBeeps, True) #Set to True to run multi thread, false to run single thread (Return once finished beep)

def testRun():
    print("Beep 1 times")
    buzzerBeep(1)
    time.sleep(1)
    print("Beep 2 times")
    buzzerBeep(2)
    time.sleep(1)
    print("Beep 3 times")
    buzzerBeep(3)

testRun()