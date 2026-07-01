import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
//Gerenciador de conexões com o banco de dados
import { createPool, Pool } from 'mysql2/promise';
@Injectable()
export class DatabaseService {
    //Conjunto de conexões com o banco de dados
    private pool: Pool
    //O ConfigService faz a leitura do arquivo .env
    constructor(private readonly configService: ConfigService) {
        //O createPool cria a conexão reutilizavel com o Mysql
        this.pool = createPool({
            host: this.configService.get<string>('DB_HOST'),
            port: Number(this.configService.get<string>('DB_PORT')),
            user: this.configService.get<string>('DB_USER'),
            password: this.configService.get<string>('DB_PASSWORD'),
            database: this.configService.get<string>('DB_NAME')
        });
    }
    //Metodo generico para executar comandos em SQL
    async query(sql: string, params?: any[]) {
        const [resultado] = await this.pool.execute(sql, params);
        return resultado;
    }
}