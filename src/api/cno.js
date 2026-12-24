const BASE_URL = 'https://api.crazyninjaodds.com/api/devigger/v1/sportsbook_devigger.aspx';
const FALLBACK_ERROR = 'Error devigging. Re-check inputs.';

export const devig = async (params) => {
    let data;

    try {
        const response = await fetch(`${BASE_URL}?api=open&Args=ev_p,fb_p,fo_o,kelly,dm&${params}`);
        if (!response.ok) throw new Error(`Request failed with status code ${response.status}`);
        data = await response.json();
    } catch {
        throw new Error(FALLBACK_ERROR);
    }

    // The API reports bad inputs as a 200 with a message
    if ('message' in data) throw new Error(data.message);

    return data;
};
