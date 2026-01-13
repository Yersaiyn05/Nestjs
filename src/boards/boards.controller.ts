import { Body,Get,Post,Controller } from '@nestjs/common';

@Controller('boards')
export class BoardsController {
    private boards = [
        {id:1, title:'My project'},
        {id:2, title:'Учеба'},
        {id:3, title:'Задачи на неделю'},
    ];
    @Get()
    getBoards(){
        return this.boards;
    }
}
   