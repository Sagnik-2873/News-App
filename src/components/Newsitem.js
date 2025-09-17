import React from 'react'

const Newsitem = (props)=> {
  
    let {title, description, imageUrl, newsUrl, author, date} = props;
    return (
      <div className="my-2">
        <div className="card">
            <img src={imageUrl?imageUrl:"https://archives.bulbagarden.net/media/upload/thumb/1/19/0772Type_Null.png/900px-0772Type_Null.png"} className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <p className="card-text"><small className="text-muted">By {author?author:"Anonymous"} on {new Date(date).toGMTString()}</small></p>
                <a rel="noreferrer" href={newsUrl} target="_blank" className="btn btn-sm btn-dark">Read more</a>
            </div>
            </div>
      </div>
    )
  }

export default Newsitem