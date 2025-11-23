"https://github.com/smart-on-fhir/health-cards/blob/88ac479efb86933da3666d6088fbc6fe79f17b42/generate-examples/src/index.ts#L62"
import base64
import re
import cv2


def capture():

  return qr_data


def fromNumeric(qr_data):

    parts = re.findall('..', qr_data[5:])

    jws = ""
    for p in parts:
    jws += chr(int(p)+ 45)

    return data


def decode(data):
 
  return base64.urlsafe_b64decode(data)


def decompress(data):
  return


"def Analyse"
"def validate"


""" const SMALLEST_B64_CHAR_CODE = 45; // "-".charCodeAt(0) === 45
const toNumericQr = (jws: string, chunkIndex: number, totalChunks: number): QRCodeSegment[] => [
  { data: 'shc:/' + ((totalChunks > 1) ? `${chunkIndex + 1}/${totalChunks}/` : ``), mode: 'byte' },
  {
    data: jws
      .split('')
      .map((c) => c.charCodeAt(0) - SMALLEST_B64_CHAR_CODE)
      .flatMap((c) => [Math.floor(c / 10), c % 10])
      .join(''),
    mode: 'numeric',
  },
]; """

""" async signJws(idTokenPayload: Record<string, unknown>, deflate = true): Promise<string> {
    const bodyString = JSON.stringify(idTokenPayload);
    const fields = deflate ? { zip: 'DEF' } : {};
    const body = deflate ? pako.deflateRaw(bodyString) : bodyString;
    const signed = await jose.JWS.createSign({ format: 'compact', fields }, this.signingKey)
      .update(Buffer.from(body))
      .final();
    return (signed as unknown) as string;
} """