# Retrieval

First ask whether everything fits in the prompt. If it does, put it there.

1. **Separate the two failures.** Was the right passage fetched? Given the right passage, was the answer right? Score each on its own, on real questions with known sources.
2. **Start with keyword search** plus filters. Add embeddings and merge the lists when meaning matters. Add a reranker when the right passage is in the top 50 but not the top 5.
3. **Cut documents along their own structure**, and keep title, section and date with each piece.
4. **Permissions first:** filter by what this reader may see before searching.
5. **Fresh:** know how a changed or deleted source leaves the index.
6. **Answer from the passages**, with a link to each. When they do not hold the answer, say so.
7. For questions that need several hops, give the model search as a tool and let it look again.

Changing the embedding model means re-indexing everything.
