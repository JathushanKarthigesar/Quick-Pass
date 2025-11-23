import cv2

arr = []

def reader():
    index = 0
    i = 10
    while i > 0:
        cap = cv2.VideoCapture(index)
        if cap.read()[0]:
            arr.append(index)
            cap.release()
            index += 1
            i -= 1
        return (arr)

reader()
print(arr)