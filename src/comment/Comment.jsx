import "../comment/comment.css"
function Comment(){
    return <>

    <div className="comment">
      <h2>Leave a Comment</h2>

      <form >
        <input type="text" name="name" id="" placeholder="name"/>
        <textarea name="comment" id="comment" placeholder="comments"></textarea>
        <button type="submit">Submit</button>
      </form>

      </div>
    
    </>
}

export default Comment;