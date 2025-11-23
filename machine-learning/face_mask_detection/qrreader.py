#QR Reader

import pyzbar.pyzbar as pyzbar
import numpy as np
import cv2, time
from imutils.video import VideoStream

def decode(im) : 
    # Find QR codes
    decodedObjects = pyzbar.decode(im)
    return decodedObjects


def qr_reader(frame):

    time.sleep(2)

    def decode(im) : 
        # Find QR codes
        decodedObjects = pyzbar.decode(im)
        return decodedObjects

    while True:
        # Capture frame-by-frame
        #frame = stream.read()
        
        im = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            
        decodedObjects = decode(im)

        for decodedObject in decodedObjects: 
            points = decodedObject.polygon
        
            # If the points do not form a quad, find convex hul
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

            x = decodedObject.rect.left
            y = decodedObject.rect.top

            a = decodedObject.data
        
            #cv2.destroyAllWindows()
            return a
            

        # Display the resulting frame
        #cv2.imshow('QR Scanner', frame)
        #key = cv2.waitKey(1)

            



    
