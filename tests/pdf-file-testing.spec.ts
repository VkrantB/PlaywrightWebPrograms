import{test, expect} from '@playwright/test'
import{PDFParse} from 'pdf-parse'


test('PDF contains the expected invoice number', async () => {

    const parser= new PDFParse({url: 'https://www.princexml.com/samples/invoice-plain/index.pdf' });
   
    const result =await parser.getText();
    //console.log(result.text);
//Extract invoice number using ReGex
    const invoiceRegex = /Invoice number:\s*(\d+)/;
    const match = result.text.match(invoiceRegex);
    
    // Assert that the invoice number is found and matches the expected value
    expect(match).not.toBeNull();
    expect(match![1]).toBe('161126');

});

test('download PDF', async ({page}) => {

 await page.goto('https://playground.bondaracademy.com/pages/extra-components/pdf-download');

 const download = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', {name: 'Download PDF'}).click()
  ]);

await download[0].saveAs('downloaded.pdf');

});

