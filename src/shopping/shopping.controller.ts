import { Body, Controller, Get, Post } from '@nestjs/common';
import { ShoppingService } from './shopping.service';
import type { Shopping } from './shopping.interface';

@Controller('shopping')
export class ShoppingController {
  constructor(private readonly shoppingService: ShoppingService) {}

  @Post()
  cadastrarLivro(@Body() livro: Shopping): Shopping {
    return this.shoppingService.adicionar(livro);
  }

  @Get()
  listarLivros(): Shopping[] {
    return this.shoppingService.listarTodos();
  }
}
