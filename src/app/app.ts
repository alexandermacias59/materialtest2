import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainComponent } from "./components/main/main.component";
import { TableComponent } from './components/table/table.component';
import { TreeComponent } from './components/tree/tree.component';

@Component({
  selector: 'app-root',
  imports: [MainComponent, TableComponent, TreeComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('materialtest2-alex');
}
