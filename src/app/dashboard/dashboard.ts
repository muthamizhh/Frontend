import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.sass'],
})
export class Dashboard {
  formData = {
    name: '',
    email: '',
    age: null
  };

  constructor(private http: HttpClient) {}

  onSubmit() {
    console.log("This is the submitted data:", this.formData);
    this.http.post('http://127.0.0.1:5000/submit', this.formData)
      .subscribe(response => {
        console.log('Success:', response);
        alert('Data submitted successfully');
      }, error => {
        console.error('Error:', error);
      });
  }
}
