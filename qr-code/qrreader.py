#QR Reader

import pyzbar.pyzbar as pyzbar
import numpy as np
import cv2
from imutils.video import VideoStream
import time

def qr_reader():


    cap = VideoStream(0).start()

    time.sleep(2)

    def decode(im) : 
        # Find QR codes
        decodedObjects = pyzbar.decode(im)
        return decodedObjects


    while (cap):
        # Capture frame-by-frame
        frame = cap.read()
        
        im = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            
        decodedObjects = decode(im)

        for decodedObject in decodedObjects: 
            points = decodedObject.polygon
        
            # If the points do not form a quad, find convex hull
            if len(points) > 4 : 
                hull = cv2.convexHull(np.array([point for point in points], dtype=np.float32))
                hull = list(map(tuple, np.squeeze(hull)))
            else : 
                hull = points;
            
            # Number of points in the convex hull
            n = len(hull)     
            # Draw the convext hull
            for j in range(0,n):
                cv2.line(frame, hull[j], hull[ (j+1) % n], (255,0,0), 3)

            a = decodedObject.data
            

            cv2.destroyAllWindows()
            return a
            

        # Display the resulting frame
        cv2.imshow('frame',frame)
        key = cv2.waitKey(1)

    
