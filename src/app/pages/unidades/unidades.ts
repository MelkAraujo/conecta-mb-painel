import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // Importado ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table'; 
import { ButtonModule } from 'primeng/button'; 
import { UnidadeService } from '../../services/unidade';

@Component({
  selector: 'app-unidades',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './unidades.html',
  styleUrl: './unidades.scss',
})
export class UnidadesComponent implements OnInit {
  
  unidades: any[] = [];

  // Adicionamos o cd no construtor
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
            let nomesMoradores = 'Vago';
            let statusUnidade = 'Vago';

            if (unidadeBanco.moradores && unidadeBanco.moradores.length > 0) {
                //nomeMorador = unidadeBanco.moradores[0].nome || 'Sem Nome';

                nomesMoradores = unidadeBanco.moradores
                .map((m: any) => m.nome)
                .join(', ');
                statusUnidade = unidadeBanco.moradores[0].status || 'Pendente';
            }

            return {
                numero: unidadeBanco.numero || 'S/N',
                bloco: unidadeBanco.bloco || '-', 
                morador: nomesMoradores,
                status: statusUnidade
            };
          });

          // A MÁGICA: Avisa o Angular para verificar as mudanças agora!
          this.cd.detectChanges();
          
          console.log('Sucesso! Tabela preenchida com:', this.unidades.length, 'itens.');
        }
      },
      error: (erro) => {
        console.error('Erro na requisição HTTP:', erro);
      }
    });
  }
}