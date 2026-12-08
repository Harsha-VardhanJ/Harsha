const ExcelJs = require('exceljs');
const { test, expect } = require('@playwright/test');

async function writeExcel(searchText, replaceText, change, filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const workSheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(workSheet, searchText);
    let cell = workSheet.getCell(output.row, output.col + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
    // await printExcelData(workSheet);
};

async function readExcel(workSheet, searchText) {
    let output = { row: -1, col: -1 };
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.col = colNumber;
            }
        })
    });
    return output;
};

async function printExcelData(workSheet) {
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            console.log(cell.value);
        })
    });
};

test('Excel Upload Download Test', async ({ page }) => {
    const searchText = "Mango";
    const updateText = "350";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const d1 = await downloadPromise;
    const filePath = await d1.path();
    console.log(filePath);
    await writeExcel(searchText, updateText, { rowChange: 0, colChange: 2 }, filePath);

    await page.locator('#fileinput').setInputFiles(filePath);
    const desiredRow = page.getByRole('row').filter({ has: page.getByText(searchText) });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateText);

});
