export interface IngredientInput {
    key : number,
    name : string,
    quantity : string,
    unit : string
}

export type IngredientField = "name" | "quantity" | "unit";

export interface StepInput {
    key : number,
    text : string
}

export interface RecipeFormData {
    title : string,
    description : string,
    imageURL : string,
    prepTime:string,
    cookTime : string,
    servings : string,
    difficulty: number,
    categoryId: string
};
