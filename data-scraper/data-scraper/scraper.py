# import requests
# from bs4 import BeautifulSoup
# import csv

# # Target URL
# url = 'https://news.ycombinator.com/'

# # Send GET request
# response = requests.get(url)
# soup = BeautifulSoup(response.text, 'html.parser')

# # Find all news title rows (updated class name)
# titles = soup.find_all('span', class_='titleline')

# # Prepare CSV file
# with open('hacker_news.csv', mode='w', newline='', encoding='utf-8') as file:
#     writer = csv.writer(file)
#     writer.writerow(['Rank', 'Title', 'Link'])  # header

#     for idx, title in enumerate(titles, 1):
#         a_tag = title.find('a')
#         if a_tag:
#             news_title = a_tag.text.strip()
#             news_link = a_tag['href'].strip()
#             writer.writerow([idx, news_title, news_link])

# print("Scraped data saved to hacker_news.csv ✅")

# import requests
# import time
# import os

# # === Configuration ===
# BEARER_TOKEN = "AAAAAAAAAAAAAAAAAAAAAJxh3QEAAAAARJ81MNHhhysFHC%2BtjFfbfzMJ6x0%3DKJYfQGali163O7POJT5pxOGBUKN30wdAjhaFXcKXG04TAaMeN5"  # Set this in your environment
# HEADERS = {"Authorization": f"Bearer {BEARER_TOKEN}"}

# # === Search queries ===
# QUERIES = {
#     "accident": "accident OR crash OR roadblock (Delhi OR Mumbai OR Bengaluru OR Kolkata OR India)",
#     "electricity issue": "power cut OR electricity failure place_country:IN",
#     "water issue": "no water OR water supply issue place_country:IN",
#     "hospital scam": "hospital scam OR medical negligence place_country:IN"
# }

# # === Search function with retry and rate limit handling ===
# def search_tweets(query, max_results=50):
#     url = "https://api.twitter.com/2/tweets/search/recent"
#     params = {
#         "query": query,
#         "tweet.fields": "created_at,author_id,text",
#         "max_results": max_results
#     }

#     retries = 3
#     for attempt in range(retries):
#         response = requests.get(url, headers=HEADERS, params=params)

#         if response.status_code == 200:
#             return response.json().get("data", [])

#         elif response.status_code == 429:
#             wait_time = 15 * 60 + 30  # 15 minutes + buffer
#             print("🚫 Rate limit hit. Waiting for 15 minutes...")
#             time.sleep(wait_time)
#         elif response.status_code == 401:
#             print("❗ Unauthorized. Check your Bearer Token.")
#             return []
#         else:
#             print(f"❌ Request failed: {response.status_code}, {response.text}")
#             return []

#     print("❗ Max retries hit. Skipping this query.")
#     return []

# # === Main execution ===
# if __name__ == "__main__":
#     for label, query in QUERIES.items():
#         print(f"🔍 Searching for: {label}")
#         tweets = search_tweets(query)

#         if tweets:
#             print(f"✅ Found {len(tweets)} tweets for: {label}")
#             for tweet in tweets:
#                 print(f"- {tweet['created_at']} | {tweet['text'][:100]}...")
#         else:
#             print(f"⚠️ No tweets found or failed for: {label}")

#         # Delay between queries to avoid compound rate limiting
#         time.sleep(10)

# import requests
# import time
# import feedparser
# import csv
# import os

# # === Search queries and Google News RSS feed URLs ===
# QUERIES = {
#     "accident": "https://news.google.com/rss/search?q=accident+India",
#     "electricity issue": "https://news.google.com/rss/search?q=electricity+cut+OR+power+outage+India",
#     "water issue": "https://news.google.com/rss/search?q=water+shortage+OR+water+issue+India",
#     "hospital scam": "https://news.google.com/rss/search?q=hospital+scam+OR+medical+negligence+India"
# }

# # === Function to fetch and parse RSS ===
# def fetch_news(feed_url):
#     try:
#         feed = feedparser.parse(feed_url)
#         return feed.entries
#     except Exception as e:
#         print(f"❌ Error fetching feed: {e}")
#         return []

# # === Write entries to CSV ===
# def write_to_csv(filename, data, mode='a'):
#     file_exists = os.path.isfile(filename)
#     with open(filename, mode, newline='', encoding='utf-8') as csvfile:
#         writer = csv.writer(csvfile)
#         if not file_exists or mode == 'w':
#             writer.writerow(['Label', 'Title', 'Published', 'Link', 'Summary'])  # Header row
#         for row in data:
#             writer.writerow(row)

# # === Main execution ===
# if __name__ == "__main__":
#     OUTPUT_FILE = "news_data.csv"
#     all_rows = []

#     for label, rss_url in QUERIES.items():
#         print(f"🔍 Searching for: {label}")
#         entries = fetch_news(rss_url)

#         if entries:
#             print(f"✅ Found {len(entries)} articles for: {label}")
#             for entry in entries[:10]:  # Limit to top 10 entries
#                 print(f"- {entry.published} | {entry.title}")
#                 print(f"  🔗 {entry.link}")
#                 row = [
#                     label,
#                     entry.title,
#                     entry.published,
#                     entry.link,
#                     entry.summary if 'summary' in entry else ''
#                 ]
#                 all_rows.append(row)
#         else:
#             print(f"⚠️ No articles found or failed for: {label}")

#         # Delay between queries
#         time.sleep(5)

#     # Write all collected rows to CSV
#     write_to_csv(OUTPUT_FILE, all_rows, mode='w')
#     print(f"\n📁 Data written to {OUTPUT_FILE}")


import praw
import pandas as pd

# Reddit API credentials
reddit = praw.Reddit(
    client_id="sAZze5_rSFghYVRz0b8m1g",
    client_secret="1AUV7_VlGshMv8MTbQx7Hb17jK6XWQ",
    user_agent="Arogyanet Bot for Civic Issue Monitoring"
)

# Keywords you're interested in
keywords = ["oxygen cylinder", "road condition", "power cut", "hospital issue", "no water"]

# Subreddits to search (you can expand this list)
subreddits = ["india", "delhi", "mumbai", "bangalore", "kolkata", "IndianSociety"]

results = []

# Search in each subreddit
for subreddit in subreddits:
    for keyword in keywords:
        print(f"🔍 Searching '{keyword}' in r/{subreddit}")
        for post in reddit.subreddit(subreddit).search(keyword, sort="new", limit=20):
            results.append([
                post.created_utc,
                post.title,
                post.selftext,
                post.subreddit.display_name,
                f"https://reddit.com{post.permalink}"
            ])

# Save results to CSV
df = pd.DataFrame(results, columns=["Timestamp", "Title", "Body", "Subreddit", "URL"])
df.to_csv("reddit_issues.csv", index=False, encoding="utf-8")
print("✅ Data saved to reddit_issues.csv")
