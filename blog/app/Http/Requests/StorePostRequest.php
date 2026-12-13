<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StorePostRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title'=>['required','min:3','max:20'],
            'content'=>['required','min:15','max:250']
        ];
    }
    public function messages(): array
    {
        return [
            'title.required'=>'The title is required boss',
            'title.min'=>'The title must be at least 3 characters boss',
            'title.max'=>'The title must not exceed 20 characters boss',
            'content.required'=>'The content is required boss',
            'content.min'=>'The content must be at least 15 characters boss',
            'content.max'=>'The content must not exceed 250 characters boss'
        ];
    }
}
