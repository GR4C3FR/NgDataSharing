import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee';
import { Products } from './products';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-share-data');

//   public employees = [{
//     id: 101,
//     firstname: 'Joseph',
//     lastname: 'Dizon',
//     email: 'jdizon@hau.edu.ph',
//   },
//   {
//     id: 102,
//     firstname: 'James',
//     lastname: 'Atienza',
//     email: 'jatienza@hau.edu.ph',
//   },
//   {
//     id: 103,
//     firstname: 'John',
//     lastname: 'Cena',
//     email: 'jcena@hau.edu.ph',
//   },
//   {
//     id: 104,
//     firstname: 'Robert',
//     lastname: 'Quintana',
//     email: 'rquintana@hau.edu.ph',
//   },
//   {
//     id: 105,
//     firstname: 'Charles',
//     lastname: 'Garcia',
//     email: 'cgarcia@hau.edu.ph',
//   },
// ];

  //   public products = [{
  //     productId: 'P-101',
  //     productName: 'Logitech Mouse',
  //     description: '6 Button Mechanical Mouse',
  //     price: 899.00,
  //   },
  //   {
  //     productId: 'P-102',
  //     productName: 'JBL BT Speaker',
  //     description: 'Waterproof Radio 360 Surround',
  //     price: 1099.00,
  //   },
  //   {
  //     productId: 'P-103',
  //     productName: 'Mechanical Keyboard',
  //     description: 'Hot-swappable RGB Backlit',
  //     price: 2395.00,
  //   },
  //   {
  //     productId: 'P-104',
  //     productName: 'Oculus Meta',
  //     description: 'All-in-one Gaming Headset',
  //     price: 22450.00,
  //   },
  // ];

  public employees: {
    id: number,
    firstname: string,
    lastname: string,
    email: string,
  }[] = [];

  public products: {
    productId: string,
    productName: string,
    description: string,
    price: number,
  }[] = [];

  constructor(private _employeeService: Employee, private _productService: Products) {}

  ngOnInit() {
    this.employees = this._employeeService.getEmployees();
    this.products = this._productService.getProducts();
  }
}
