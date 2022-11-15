import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee,EmployeesService } from 'app/services/employee.service';
// import { Workbook } from 'exceljs';
// import saveAs from 'file-saver';
// import { exportDataGrid } from 'devextreme/excel_exporter';
// import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
// import { jsPDF } from 'jspdf';


@Component({
  selector: 'app-user-dx',
  templateUrl: './user-dx.component.html',
  styleUrls: ['./user-dx.component.css']
})
export class UserDxComponent implements OnInit {

  employees: Employee[] = [];
  expanded: Boolean = true;


  constructor(private http: HttpClient,service: EmployeesService) {
    this.employees = service.getEmployees();
  }


  ngOnInit(): void {
   
  }

   // ...
//    exportGrid(e) {
//     const workbook = new Workbook(); 
//     const worksheet = workbook.addWorksheet('Sales'); 
//     exportDataGrid({ 
//         worksheet: worksheet, 
//         component: e.component
//     }).then(function() {
//         workbook.xlsx.writeBuffer().then(function(buffer: BlobPart) { 
//             saveAs(new Blob([buffer], { type: "application/octet-stream" }), "Sales.xlsx"); 
//         }); 
//     }); 
//     e.cancel = true; 
// }


}
