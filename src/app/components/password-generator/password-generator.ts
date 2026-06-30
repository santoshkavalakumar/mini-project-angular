import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-password-generator',
  imports: [],
  templateUrl: './password-generator.html',
  styles: ``,
})
export class PasswordGenerator {

  password = signal("");

  generate(){
    const chars = "ABCDEFGHIJKLMNOPQRSTWXYZabcdefghijklmnopqrstwxyz0123456789!@#&";

    let pass = " ";

    for (let i=0; i<12; i++){
      pass += chars[Math.floor(Math.random() * chars.length)];
    }

    this.password.set(pass);
  }
}
