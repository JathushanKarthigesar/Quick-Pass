import json

def qr_validator(d_data):

    loaded_data = json.loads(d_data)

    entries = 0

    for x in loaded_data["vc"]["credentialSubject"]["fhirBundle"]["entry"]:
        entries = entries + 1

    if entries > 2: 
        return True  
    if entries <= 2:
        return False
