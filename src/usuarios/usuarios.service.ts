import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { DatabaseService } from 'src/database/database.service';
import { hash } from 'bcrypt';
@Injectable()
export class UsuariosService {
    //Injetamos o DatabaseService para poder acessar o banco
constructor(private readonly databaseService:DatabaseService){
}
    //Metodo responsavel por cadastrar um usuario
    async criar(CreateUsuarioDto:CreateUsuarioDto){

        //Extraimos os dados enviados no corpo da requisição
        const {nome, email, senha}= CreateUsuarioDto

        const senhaHast = await hash(senha, 10);

        //Comando SQL para inerir o usuario no banco
        const sql =`INSERT INTO usuario(nome, email, senha) VALUES(?,?,?)`;

        //Neste primeiro momento, salvamos a senha como o usuario digitar
        await this.databaseService.query(sql,[nome, email, senhaHast])
        return{
            mensagem:'Usuario cadastrado com sucesso!'
        };
    }
}
