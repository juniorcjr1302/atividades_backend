import { Injectable } from '@nestjs/common';
import { Shopping } from './shopping.interface';

@Injectable()
export class ShoppingService {
  private livros: Shopping[] = [];

  adicionar(livro: Shopping): Shopping {
    this.livros.push(livro);
    return livro;
  }

  listarTodos(): Shopping[] {
    return this.livros;
  }
}
