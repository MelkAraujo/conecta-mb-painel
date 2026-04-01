import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // Adicionado Router
import { CommonModule } from '@angular/common'; // Adicionado para o *ngIf
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';
import { AuthService } from '../../services/auth'; // Adicionado nosso AuthService

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule, AppFloatingConfigurator],
    template: `
        <app-floating-configurator />
        <div class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-screen overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20" style="border-radius: 53px">
                        <div class="text-center mb-8">
                            <i class="pi pi-building text-primary" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                            <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-4">Edifício Montebelo</div>
                            <span class="text-muted-color font-medium">Acesso Restrito ao Síndico</span>
                        </div>

                        <div>
                            <label for="email1" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">E-mail</label>
                            <input pInputText id="email1" type="text" placeholder="Endereço de e-mail" class="w-full md:w-120 mb-8" [(ngModel)]="email" />

                            <label for="password1" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">Senha</label>
                            <p-password id="password1" [(ngModel)]="password" placeholder="Sua senha" [toggleMask]="true" styleClass="mb-4" [fluid]="true" [feedback]="false"></p-password>

                            <div class="flex items-center justify-between mt-2 mb-8 gap-8">
                                <div class="flex items-center">
                                    <p-checkbox [(ngModel)]="checked" id="rememberme1" binary class="mr-2"></p-checkbox>
                                    <label for="rememberme1">Lembrar-me</label>
                                </div>
                            </div>
                            
                            <div *ngIf="mensagemErro" class="p-error mb-4" style="color: #ef4444; font-weight: bold; text-align: center;">
                                {{ mensagemErro }}
                            </div>

                            <p-button label="Entrar" styleClass="w-full" (onClick)="fazerLogin()"></p-button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class Login {
    email: string = '';
    password: string = '';
    checked: boolean = false;
    mensagemErro: string = '';

    // Injetamos o AuthService e o Router
    constructor(private authService: AuthService, private router: Router) {}

    fazerLogin() {
        this.mensagemErro = ''; // Limpa os erros ao tentar de novo
        
        // Cuidado: aqui eu mudei para this.password para bater com a variável do template
        this.authService.login(this.email, this.password).subscribe({
            next: (resposta) => {
                // Sucesso! Vai para o Dashboard
                this.router.navigate(['/']);
            },
            error: (erro) => {
                // Erro 401 ou 400
                this.mensagemErro = 'E-mail ou senha incorretos! Acesso negado.';
                console.error('Erro no login:', erro);
            }
        });
    }
}