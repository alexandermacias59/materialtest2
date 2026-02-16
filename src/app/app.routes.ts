import { Routes } from '@angular/router';
import { TreeComponent } from './components/tree/tree.component';
import { TableComponent } from './components/table/table.component';
import { MainComponent } from './components/main/main.component';
import { AddressFormComponent } from './components/address-form/address-form.component';

export const routes: Routes = [
    {path: '', redirectTo: 'main', pathMatch: 'full'},
    // {path: 'main', component: MainComponent},
    {path: 'table', component: TableComponent},
    {path: 'tree', component: TreeComponent},
    {path: 'address-form', component: AddressFormComponent},
];
