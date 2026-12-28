from pathlib import Path
import zipfile,base64,gzip
src=Path(__file__).resolve().parent
worker=(src/'ocr-src/tesseract-core-lstm.js').read_text()+'\n;\n'
worker+='''async function asset(name) {
 const bytes=Uint8Array.from(atob(assets[name]),s=>s.charCodeAt(0))
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))
 return new Uint8Array(await new Response(stream).arrayBuffer())
}
const assets={
'''
for key in ['eng.traineddata','tesseract-core-lstm.wasm']:
 worker+=repr(key)+':"'+base64.b64encode(gzip.compress((src/'ocr-src'/key).read_bytes(),compresslevel=4,mtime=0)).decode()+'",\n'
worker+='}\nself.onmessage = '+(src/'ocr-src/reader.js').read_text().split('self.onmessage = ')[1]
(src/'reader25.js').write_text(worker,encoding='utf-8')
