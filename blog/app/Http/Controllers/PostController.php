<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePostRequest;
use App\Models\Post;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $posts=Post::all();
        //
        return view('welcome',['posts'=>$posts]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return view ('create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePostRequest $request,Post $post)
    {
    //    dd($request->validated());

    $post= Post::create([
        'title'=> request('title'),
        'content'=>request('content')
    ]);
    return redirect()->route('posts.show',$post);

    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {

        return view('show',['posts'=>$post]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Post $post)
    {
        // return view('edit');
        return view('edit',['posts'=>$post]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StorePostRequest $request, Post $post)
    {
        //    

        $post->update([
           'title'=> request('title'),
           'content'=>request('content')
        ]);

        
       return redirect("/posts/{$post->id}");

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        //
        $post->delete();
        return to_route('posts');
    }
}
