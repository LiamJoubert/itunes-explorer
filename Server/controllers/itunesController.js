import axios from "axios";

/*
iTunes controller handles get requests to API and fethces results from the itunes API.
Validates a search term and makesa  get request to the iTunes API.

Returns the iTunes API respond or an error*/
export const searchiTunes = async (req, res) => {
  const { term, media } = req.query;

  if (!term) {
    return res.status(400).json({ message: "Search term is required" });
  }

  try {
    const response = await axios.get("https://itunes.apple.com/search", {
      params: {
        term,
        media: media || "all",
        limit: 50,
      },
    });

    res.json(response.data);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch from iTunes", error: error.message });
  }
};
