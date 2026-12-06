import React from "react";
import Post from "./Post";

class PostList extends React.Component {
  render() {
    return (
      <div>
        {this.props.programs.map((program) => (
          <Post
            id={program.id}
            name={program.name}
            description={program.description}
            removePost={this.props.removePost}
          />
        ))}
      </div>
    );
  }
}

export default PostList;
