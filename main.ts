import '@angular/compiler';
import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterLink, RouterOutlet, provideRouter } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

const accounts = [
  { id: 'checking', name: 'Checking • 1042' },
  { id: 'savings', name: 'Savings • 8061' }
];

@Component({
  selector: 'bank-app',
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
class App {}

@Component({
  imports: [RouterLink],
  template: `
    <h1>Dashboard</h1>
    <section>
      <h2>My accounts</h2>
      @for (account of accounts; track account.id) {
        <p>{{account.name}} <small>USD</small></p>
      }
      <button routerLink="/transfer">Transfer Fund</button>
    </section>`
})
class Dashboard { accounts = accounts; }

@Component({
  imports: [RouterLink, FormsModule],
  template: `
    <a routerLink="/">Back to dashboard</a>
    <h1>Transfer Fund</h1>
    @if (reference()) {
      <section role="status"><h2>Transfer successful</h2>Reference {{reference()}}</section>
    } @else {
      <form #form="ngForm" (ngSubmit)="send(form)">
        <fieldset [disabled]="pending()">
          <label>Source Account
            <select name="sourceAccount" ngModel required>
              <option value="">Choose an account</option>
              @for (a of accounts; track a.id) {
                <option [value]="a.id">{{a.name}}</option>
              }
            </select>
          </label>
          <label>Recipient Account Number
            <input name="recipientAccountNumber" ngModel required pattern="[0-9]{10}" inputmode="numeric" placeholder="10 digits">
          </label>
          <label>Amount (USD)
            <input name="amount" ngModel required pattern="[0-9]+([.][0-9]{1,2})?" inputmode="decimal" placeholder="0.00">
          </label>
          <label>Description
            <textarea name="description" ngModel required maxlength="120"></textarea>
          </label>
          @if (error()) { <div role="alert">{{error()}}</div> }
          <button type="submit">{{pending() ? 'Sending…' : 'Submit Transfer'}}</button>
        </fieldset>
      </form>
    }`
})
class Transfer {
  accounts = accounts;
  pending = signal(false);
  reference = signal('');
  error = signal('');

  async send(form: NgForm) {
    if (this.pending()) return;
    const data = form.value;
    const amount = Number(data.amount);
    if (form.invalid || !data.description?.trim() || !(amount > 0 && amount <= 10000)) {
      this.error.set('Complete all fields. Use a 10-digit recipient and $0.01 to $10,000.00 with up to two decimal places.');
      return;
    }
    this.pending.set(true);
    this.error.set('');
    try {
      const response = await fetch('/api/transfers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, amount })
      });
      if (!response.ok) throw Error();
      const { reference } = await response.json();
      if (!reference) throw Error();
      this.reference.set(reference);
    } catch {
      this.error.set('Transfer failed. Please try again.');
    } finally {
      this.pending.set(false);
    }
  }
}

bootstrapApplication(App, {
  providers: [provideRouter([
    { path: '', component: Dashboard },
    { path: 'transfer', component: Transfer }
  ])]
});
