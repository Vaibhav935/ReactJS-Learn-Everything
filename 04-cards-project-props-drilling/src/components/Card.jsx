import React from "react";
import { Bookmark } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';


const Card = (props) => {

  return (
    <div className="card">
      <div>
        <div className="top">
          <img
            src={props.brandLogo}
            alt=""
          />
          <button>
            Save <Bookmark size={14} />
          </button>
        </div>
        <div className="center">
          <h3>
            {props.company} <span>{props.datePosted}</span>
          </h3>
          <h2>{props.post}</h2>
          <div>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="price">
          <h4>{props.pay}</h4>
          <p className="loc">{props.location}</p>
        </div>
        <button className="apply">Apply Now</button>
      </div>
    </div>
  );
};

export default Card;
