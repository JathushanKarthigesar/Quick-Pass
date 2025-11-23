#QR Decoder

from email.mime import base
from pdb import Restart
import re, base64, zlib


def qr_decoder(r_data):

    #### Reverts toNumericQr function used to generate QR code #####

    groups = re.findall("..", r_data[7:])

    jws = ""
    for p in groups:
        jws += chr(int(p) + 45)

    ########

    #### Base64 decodes the JWS ####

    def decode(data):
        missing_padding = len(data) % 4
        if missing_padding:
            data += "="*(4 - missing_padding)
        return base64.urlsafe_b64decode(data)

    jws_groups = list(map(decode, jws.split(".")))

    ########

    #### Decompresses the data section ####

    shc_data = zlib.decompress(jws_groups[1], wbits = -15)

    ########

    #Displays readable QR data  
    #print("SHC DATA:")
    #print(shc_data)
    return shc_data

