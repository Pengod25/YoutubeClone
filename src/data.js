export const API_KEY = 'AIzaSyArJ2akQHbqr92VWsHYRvZiZVI168oZdyE'



export const viewsValue = (value) => {
    if (value >= 1000000) {
        return (value / 1000000).toFixed(1) + 'M';
    } else if (value >= 1000) {
        return (value / 1000).toFixed(1) + 'K';
    } else {
        return value;
    }
}