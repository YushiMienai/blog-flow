<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Comment;
use App\Http\Requests\StoreCommentRequest;
use Illuminate\Http\JsonResponse;

class CommentController extends Controller
{
    /**
     * Store a newly created comment.
     */
    public function store(StoreCommentRequest $request, Article $article): JsonResponse
    {
        $comment = $article->comments()->create($request->validated());

        return response()->json([
            'message' => 'Comment added successfully',
            'data' => $comment
        ], 201);
    }
}
?>
