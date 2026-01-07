import { Routes } from '@angular/router';
import { Login } from './Pages/login/login';
import { Header } from './Pages/header/header';
import { Employee } from './Pages/employee/employee';
import { LeaveBalance } from './Pages/leave-balance/leave-balance';
import { LeaveRequest } from './Pages/leave-request/leave-request';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Header,
        children: [
            {
                path: 'employee',
                component: Employee
            },
            {
                path: 'balance',
                component: LeaveBalance
            },
            {
                path: 'leave_request',
                component: LeaveRequest
            }
        ]
    }
];
