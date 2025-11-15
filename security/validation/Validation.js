export class Validation{
    constructor(schema){
        this.schema = schema
    }

    async validateTotal(obj){
            try{
                return await this.schema.parseAsync(obj)
            }catch(err){
                //console.log(err)
                throw err;
            }
    }

    async validatePartial(obj){
        try{
            return await this.schema.partial().parseAsync(obj)
        }catch(err){
            //console.log(err)
            throw err;
        }
    }
}