<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCommentRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'author_name' => ['required', 'string', 'min:2', 'max:100'],
            'content' => ['required', 'string', 'min:3', 'max:2000'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'author_name.required' => 'Name is required',
            'author_name.min' => 'Name must be at least 2 characters',
            'author_name.max' => 'Name may not be greater than 100 characters',
            'content.required' => 'Comment is required',
            'content.min' => 'Comment must be at least 3 characters',
            'content.max' => 'Comment may not be greater than 2000 characters',
        ];
    }
}
?>

