import urllib.request
import json
import os

def find_and_download_video():
    print("Searching GitHub for a public space mp4 video...")
    
    # We can try a few raw github URLs of repositories that are known to host space loops.
    urls = [
        # A public hyprland theme video
        "https://raw.githubusercontent.com/orlandofw/dotfiles/main/hypr/wallpapers/space.mp4",
        # Another space video in github dotfiles
        "https://raw.githubusercontent.com/TritonPr/Hyprland-Dotfiles/master/wallpapers/Space.mp4",
        # A known space loop on raw github
        "https://github.com/reddtower/SpaceBackground/raw/master/space.mp4",
        # NASA SVS UHD loop (ISS Pass over Mediterranean, very beautiful ISS view but may be large)
        "https://svs.gsfc.nasa.gov/vis/a000000/a004300/a004353/UHD_ISS_Pass_over_the_Mediterranean_at_Night_1080p.mp4"
    ]
    
    for url in urls:
        try:
            print(f"Trying to download: {url}")
            # Request with a browser User-Agent
            req = urllib.request.Request(
                url, 
                headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
            )
            with urllib.request.urlopen(req, timeout=15) as response:
                size = int(response.info().get('Content-Length', 0))
                # Make sure it's a real video file (greater than 1MB and less than 35MB)
                if size > 1000000 and size < 35000000:
                    print(f"Found active video! Size: {size / (1024*1024):.2f} MB. Downloading...")
                    os.makedirs("public", exist_ok=True)
                    with open("public/cosmos.mp4", "wb") as f:
                        f.write(response.read())
                    print("Download complete! Saved as public/cosmos.mp4")
                    return True
                else:
                    print(f"Skipping: size {size} bytes is not in the desired range.")
        except Exception as e:
            print(f"Failed for {url}: {e}")
            
    print("Could not download a video from the list.")
    return False

if __name__ == "__main__":
    find_and_download_video()
