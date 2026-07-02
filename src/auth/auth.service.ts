import { Injectable, UnauthorizedException } from '@nestjs/common';
import { compare } from 'bcrypt';
import { DatabaseService } from 'src/database/database.service';
import{Usuario} from './interface/usuario.interface';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from 'src/usuarios/usuarios.service';

@Injectable()
export class AuthService {
    constructor(private readonly databaseService:DatabaseService, private jwtService:JwtService){}
    async login(LoginDto:LoginDto){
        const{email, senha} = LoginDto;
        const resultado = await this.databaseService.query(
            `SELECT id, nome, email, senha FROM usuario WHERE email=?`,[email]
        );

        //Convertendo o resultado para uma lista de usuarios 
        const usuarios = resultado as Usuario[];

        //Pegamos o primeiro usuario encontrado
        const usuario = usuarios[0];

        //Se o email não existir no banco, retornamos erro
        if(!usuario) {
            throw new UnauthorizedException('Email ou senha invalidos');
        }
        //Encontrado o email, vamos comparar a senha digitada com o hash salvo on banco de dados
        const senhaValida = await compare(senha,usuario.senha);
        //Se a senha estivar incorreta, retorna erro
        if(!senhaValida){
            throw new UnauthorizedException('Email ou senha invalidos')
        }

        //Payload é a informação que ira dentro do token
        const payload = {
            id: usuario.id,
            email: usuario.email
        }
        //geramos o token JWT com a informações do payload
        const token = this.jwtService.sign(payload);

        //Se chegar ate aqui é porque o Login deu certo
        return{
            mensagem: 'Login realizado com sucesso',
            access_token: token, //token usado para as proximas requisições 
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        };
    }
}
