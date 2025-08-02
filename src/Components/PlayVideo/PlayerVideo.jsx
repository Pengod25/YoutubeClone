import React, { useEffect, useState } from 'react'
import './PlayerVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
import { API_KEY } from '../../data'
import { viewsValue } from '../../data'
import moment from 'moment'
import { useParams } from 'react-router-dom'

const PlayerVideo = () => {

    const {videoId} = useParams();

    const [apiData, setApiData] = useState(null);
    const [channelData, setChannelData] = useState(null);
    const [commentsData, setCommentsData] = useState([]);

    const fetchVideoData = async () => {
        const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;

        await fetch(videoDetails_url)
            .then(response => response.json())
            .then(data => setApiData(data.items[0]))
            .catch(error => console.error('Error fetching video data:', error));
    }

    const fetchChannelData = async () => {
        const channelDetails_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`; 

        await fetch(channelDetails_url)
        .then(response => response.json())
        .then(data => setChannelData(data.items[0]))
        .catch(error => console.error('Error fetching channel data:', error));
    }

    const fetchCommentsData = async () => {
        const comments_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&key=${API_KEY}`;

        await fetch(comments_url)
            .then(response => response.json())
            .then(data => setCommentsData(data.items))
            .catch(error => console.error('Error fetching comments data:', error));
    }

    useEffect(() => {
        fetchVideoData();
    }, [videoId]);


    useEffect(() => {
        fetchChannelData();
    },[apiData]);

    useEffect(() => {
        fetchCommentsData();
    }, []);

  return (
    <div className='play-video'>
        {/* <video src={video1} controls autoPlay muted></video> */}
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <h3>{apiData ? apiData.snippet.title : 'Title Here'}</h3>
        <div className="play-video-info">
            <p>{viewsValue(apiData ? apiData.statistics.viewCount : '16')} Views &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : '02-1-12'}</p>
            <div>
                <span><img src={like} alt="" /> {viewsValue(apiData ? apiData.statistics.likeCount : '16')}</span>
                <span><img src={dislike} alt="" /> 2</span>
                <span><img src={share} alt="" /> Share</span>
                <span><img src={save} alt="" /> Save</span>
            </div>
        </div>
        <hr />
        <div className="publisher">
            <img src={channelData ? channelData.snippet.thumbnails.default.url : jack} alt="" />
            <div>
                <p>{apiData ? apiData.snippet.channelTitle : 'Title Here'}</p>
                <span>{viewsValue(channelData ? channelData.statistics.subscriberCount : '')} Subscribers</span>
            </div>
            <button>Subscribe</button>
        </div>
        <div className="vid-description">
            <p>{(apiData ? apiData.snippet.description + <span> ...less</span> : '').slice(0, 250)}<span> ...more</span></p>
            <hr />
            <h4>{viewsValue(apiData ? apiData.statistics.commentCount : '16')} Comments</h4>
           {commentsData.map((item, index) => {
            return (
                <div className="comment" key={index}>
                    <img src={item ? item.snippet.topLevelComment.snippet.authorProfileImageUrl : user_profile} alt="" />
                    <div>
                        <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>{moment(item.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span></h3>
                        <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>{item.snippet.topLevelComment.snippet.likeCount}</span>
                            <img src={dislike} alt="" />
                        </div>
                    </div>
                </div>
            )
           })}
        </div>
    </div>
  )
}

export default PlayerVideo