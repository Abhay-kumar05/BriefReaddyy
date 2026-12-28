const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
try{
 const url='http://127.0.0.1:3295/'
 const errors=[]
 for(const i of [0,1]){
  const page=await b.newPage({viewport:{width:i?390:1280,height:850},hasTouch:!!i})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>399)errors.push(r.url()+' '+r.status())})
  page.on('request',r=>{if(r.method()!=='GET'||!r.url().startsWith(url)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push(r.url().slice(0,100))})
  if(i===0){
   await page.goto(url+'reader-check.html')
   await page.locator('#state.pass,#state.fail').waitFor({timeout:95000})
   console.log(await page.locator('#state').textContent(), await page.locator('#result').textContent())
   assert.match(await page.locator('#state').textContent(),/PASS/)
  }
  await page.goto(url)
  if(i)await page.locator('#hi').click()
  const [picker]=await Promise.all([page.waitForEvent('filechooser'),page.locator('#scan').click()])
  await picker.setFiles(i?'samples/hinglish.png':'samples/english.png')
  await page.locator('#scannedRequest,.scan-error').first().waitFor({timeout:95000})
  console.log(i,await page.locator('#body').innerText())
  assert.equal(await page.locator('#scannedRequest').count(),1)
  const found=await page.locator('.scan-results').textContent()
  for(const p of [/25,000/,/15 Mar/,/blog/i])assert.match(found,p)
  await page.locator('#choices .primary').click()
  assert.match(await page.locator('#original').textContent(),/25000/)
  assert.equal(await page.locator("#summary").count(),0);await page.locator("#tabs button").nth(2).click();assert.equal(await page.getByRole("button",{name:/^(Answer|Jawab likho)$/}).count(),0);assert.equal(await page.locator(".reply textarea").count(),1);
  await page.close()
 }
 console.log('Errors',errors);assert.deepEqual(errors,[])
 console.log('Full OCR passed')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
