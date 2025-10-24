import { Model } from "mongoose";
import { IPost } from "../models/Post.js";

/**
 * Challenge 6: Update Operations
 *
 * O gerente de produto percebeu que o post com ID 1 não está sendo exibido na versão mobile
 * do site porque não tem 'mobile' na lista de targets. Ele pediu para você adicionar 'mobile'
 * aos targets desse post, mas sem duplicar se já existir.
 */
export async function solution(Post: Model<IPost>) {
  // Sua solução aqui

  return Post.findOneAndUpdate(
    { id: 1 },
    { $addToSet: { targets: "mobile" } },
    { new: true },
  );

  // Também funciona: Mas ai precisa que a função seja async
  // await Post.findOneAndUpdate({ id: 1 }, { $addToSet: { targets: "mobile" } });
  // return Post.findOne({ id: 1 });
}
