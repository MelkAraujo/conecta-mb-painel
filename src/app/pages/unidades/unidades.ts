import { Component, OnInit, ChangeDetectorRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnidadeService } from '../../services/unidade';

// Imports do PrimeNG
import { TableModule, Table } from 'primeng/table'; 
import { ButtonModule } from 'primeng/button'; 
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-unidades',
  standalone: true,
  imports: [
    CommonModule, 
    TableModule, 
    ButtonModule, 
    InputTextModule, 
    TagModule, 
    RippleModule
  ],
  templateUrl: './unidades.html',
  styleUrl: './unidades.scss',
})
export class UnidadesComponent implements OnInit {
  @ViewChild('dt') dt: Table | undefined;
  unidades: any[] = [];
  expandedRows: any = {}; 

  constructor(
    private unidadeService: UnidadeService,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    this.carregarUnidades();
  }

  carregarUnidades() {
    this.unidadeService.buscarUnidades().subscribe({
      next: (resposta: any) => {
        const listaReal = resposta.data;

        if (listaReal && Array.isArray(listaReal)) {
          this.unidades = listaReal.map((unidadeBanco: any) => {
            
            // 1. Calculamos a quantidade real de moradores
            const qtd = unidadeBanco.moradores?.length || 0;
            
            // 2. Criamos a string de nomes para exibir na tabela e permitir busca
            let nomesMoradores = 'Vago';
            if (qtd > 0) {
                nomesMoradores = unidadeBanco.moradores
                    .map((m: any) => m.nome)
                    .join(', ');
            }

            return {
                numero: unidadeBanco.numero || 'S/N',
                // Removido o campo 'bloco' pois não usaremos mais
                morador: nomesMoradores, 
                quantidade: qtd, // Novo campo para o p-tag e ordenação
                moradoresRaw: unidadeBanco.moradores || [] // Dados para a expansão interna
            };
          });

          this.cd.detectChanges();
        }
      },
      error: (erro) => console.error('Erro na requisição:', erro)
    });
  }

  onGlobalFilter(table: Table, event: Event) {
      table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
  }
}