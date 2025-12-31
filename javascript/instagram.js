var like=async()=>{
    let lik=true
    return new Promise((likingPost,unlikingPost)=>{
        if(lik){
            likingPost("Post is liked by this user");
        }else{
            unlikingPost("your post is not liked by this user")
            
        }
    });  
}


var share=async()=>{
    let shar=true
    return new Promise((sharingPost,unsharingPost)=>{
        if(shar){
            sharingPost("Post is shared by this user");
        }else{
            unsharingPost("your post is not shared by this user")
            
        }
    });
}

var post=async()=>{
    let create=true
    let post=new Promise((createPost,deletePost)=>{
        if(create)
            createPost("Post created");
        else
            deletePost("Post deleted");
    })
    var [posting,liking,sharing]=await Promise.all([post,like(),share()])
    console.log(posting)
    console.log(liking)
    console.log(sharing)
}
post()