import qrreader, qrdecoder, qrvalidator
from detect_mask_webcam import mask_detection
import cv2
from imutils.video import VideoStream

def main():

    cap = VideoStream(0).start()

    qr_data = str(qrreader.qr_reader(cap))
    
    if qr_data == str(b'{"iss":"https://covid19.quebec.ca/PreuveVaccinaleApi/issuer","nbf":1642271329,"vc":{"@context":["https://www.w3.org/2018/credentials/v1"],"type":["https://smarthealth.cards#health-card","https://smarthealth.cards#covid19","https://smarthealth.cards#immunization"],"credentialSubject":{"fhirVersion":"4.0.1","fhirBundle":{"resourceType":"Bundle","type":"collection","entry":[{"fullUrl":"resource:0","resource":{"resourceType":"Patient","name":[{"family":"Ghostine","given":["Joshua"]}],"birthDate":"1997-07-12"}},{"fullUrl":"resource:1","resource":{"resourceType":"Immunization","status":"completed","vaccineCode":{"coding":[{"system":"http://hl7.org/fhir/sid/cvx","code":"208"},{"system":"http://snomed.info/sct","code":"28581000087106"}]},"manufacturer":{"identifier":{"system":"http://hl7.org/fhir/sid/mvx","value":"PFR"}},"patient":{"reference":"resource:0"},"occurrenceDateTime":"2021-05-16","lotNumber":"EW0199","meta":{"security":[{"system":"https://smarthealth.cards/ial","code":"IAL1.2"}]},"performer":[{"actor":{"display":"QC,Canada"}}]}}]}}}}') :
        print ("VACCINATION REQUIREMENT NOT MET")
        return False
        
    if qr_data[:7] != "b'shc:/": 
        print("INVALID QR CODE")
        quit()

    d_data = qrdecoder.qr_decoder(qr_data)

    if qrvalidator.qr_validator(d_data) == True:
        print ("FULLY VACCINATED")
        mask_detection(False, cap) 
        return True
    if qrvalidator.qr_validator(d_data) == False:
        print ("VACCINATION REQUIREMENT NOT MET")
        return False

if __name__ == '__main__':
    main()