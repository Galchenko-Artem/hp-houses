export type House = 'Gryffindor' | 'Slytherin' | 'Hufflepuff' | 'Ravenclaw' | '';

export interface Character {
  name: string;                    
  house: House;                    
  dateOfBirth?: string;           
  hogwartsStudent: boolean;       
}