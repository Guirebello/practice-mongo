import { Model } from "mongoose";
import { IPost } from "../models/Post.js";

/**
 * Challenge 8: Aggregation with Lookup
 *
 * O Medium contratou você para desenvolver um feature em que precisa listar as publicações
 * que incluem arquivos de mídia de "video", nesse feature é muito importante que tenha os
 * autores para que os créditos sejam devidamente mencionados.
 */

// dar um match nos arquivos que tem o kind video
// pegar o array de author da collection post e com os id de lá, procurar os mesmos na collection authors

export function solution(Post: Model<IPost>) {
  // Sua solução aqui
  return Post.aggregate([
    {
      $match: {
        kind: "video",
      },
    },
    {
      $lookup: {
        from: "authors",
        let: { ids: "$authors" },
        pipeline: [
          {
            $match: {
              $expr: { $in: ["$id", "$$ids"] },
            },
          },
        ],
        as: "authorDetails",
      },
    },
  ]);
}
