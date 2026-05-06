import Types "../types/generator";
import Text "mo:core/Text";

module {
  /// Generate 3 title suggestions based on topic, tone, and length preference.
  func currentYear() : Text { "2025" };

  func sanitizeHashtag(topic : Text) : Text {
    // Replace spaces with empty string, keep alphanumeric chars, capitalize first letter of each word
    let words = topic.split(#char ' ');
    let joined = words.join("");
    joined;
  };

  public func generateTitles(request : Types.GenerationRequest) : [Text] {
    let topic = request.topic;
    let topicUp = topic.toUpper();

    // Length targets: short ~40, medium ~60, long ~80 chars
    switch (request.tone) {
      case (#professional) {
        switch (request.titleLength) {
          case (#short) [
            "How to Master " # topic,
            "A Guide to " # topic,
            topic # ": What You Need to Know",
          ];
          case (#medium) [
            "The Complete Professional Guide to " # topic,
            "Understanding " # topic # ": Key Strategies for Success",
            "How Industry Leaders Are Leveraging " # topic # " Today",
          ];
          case (#long) [
            "The Definitive Professional Playbook for Mastering " # topic # " in " # currentYear(),
            "How Top Experts Are Using " # topic # " to Drive Results: A Deep-Dive Analysis",
            "Everything You Need to Know About " # topic # ": An Expert Professional Breakdown",
          ];
        };
      };
      case (#casual) {
        switch (request.titleLength) {
          case (#short) [
            "Let's Talk About " # topic,
            topic # " is Actually Amazing",
            "My Honest Take on " # topic,
          ];
          case (#medium) [
            "I Tried " # topic # " for 30 Days — Here's What Happened",
            "Why Everyone's Talking About " # topic # " Right Now",
            topic # ": The Chill Guide You've Been Waiting For",
          ];
          case (#long) [
            "Okay So I Finally Tried " # topic # " and I Have Some Thoughts You Need to Hear",
            "We Spent a Week Testing " # topic # " and Honestly? Here's Our Unfiltered Review",
            "The No-Fluff, No-Hype Casual Guide to " # topic # " That Actually Makes Sense",
          ];
        };
      };
      case (#humorous) {
        switch (request.titleLength) {
          case (#short) [
            topic # ": A Comedy in 3 Acts",
            "The Ridiculous Truth About " # topic,
            "Why " # topic # " Is Lowkey Hilarious",
          ];
          case (#medium) [
            "I Accidentally Became an Expert in " # topic # " (Please Send Help)",
            topic # " Made Me Do This — And I Have No Regrets",
            "An Entirely Unserious Deep Dive Into " # topic # " That You'll Actually Enjoy",
          ];
          case (#long) [
            "How I Stumbled Into " # topic # " and Somehow Didn't Embarrass Myself (A True Story)",
            "The Most Unnecessarily Thorough Guide to " # topic # " Ever Written by a Slightly Confused Person",
            "" # topic # ": A Comedy, A Tragedy, and Somehow Also a Tutorial — You're Welcome",
          ];
        };
      };
      case (#inspirational) {
        switch (request.titleLength) {
          case (#short) [
            topic # " Changed My Life",
            "The Power of " # topic,
            "Start Your Journey with " # topic,
          ];
          case (#medium) [
            "How " # topic # " Transformed the Way I See the World",
            "The Life-Changing Magic of Embracing " # topic # " Every Day",
            "You Have What It Takes: A Story About " # topic # " and Belief",
          ];
          case (#long) [
            "From Zero to Unstoppable: How Mastering " # topic # " Rewired My Entire Mindset for Good",
            "This Is Your Sign to Start " # topic # " — The Journey That Will Redefine Who You Are",
            "The Inspiring True Story of How " # topic # " Pushed Me Beyond Every Limit I Thought I Had",
          ];
        };
      };
      case (#clickbait) {
        switch (request.titleLength) {
          case (#short) [
            topicUp # " SECRETS REVEALED!",
            "You Won't Believe This About " # topic,
            "This " # topic # " Hack Changes EVERYTHING",
          ];
          case (#medium) [
            "" # topic # ": The ONE Secret They Don't Want You to Know About!",
            "SHOCKING: What " # topic # " Does to You After Just 7 Days!",
            "We Found the ULTIMATE " # topic # " Hack and You Won't Believe the Results!",
          ];
          case (#long) [
            "EXPOSED: The Controversial Truth About " # topic # " That Experts Are Desperately Trying to Hide!",
            "She Tried " # topic # " Every Day for 21 Days — The Transformation Will Leave You Speechless!",
            "The Insane " # topic # " Trick That's Going Viral Everywhere — Doctors and Experts Are STUNNED!",
          ];
        };
      };
    };
  };

  /// Generate 3 description suggestions matching the given titles/request.
  public func generateDescriptions(request : Types.GenerationRequest) : [Text] {
    let topic = request.topic;

    let (emoji1, emoji2, emoji3, cta, hashtags) = switch (request.tone) {
      case (#professional) (
        "📊", "💼", "✅",
        "Subscribe for weekly professional insights and actionable strategies.",
        "#" # sanitizeHashtag(topic) # " #Professional #BusinessTips #Success #Productivity"
      );
      case (#casual) (
        "😊", "✨", "💬",
        "Drop a comment and let me know your thoughts — I'd love to chat!",
        "#" # sanitizeHashtag(topic) # " #JustChatting #Lifestyle #Relatable #Vibes"
      );
      case (#humorous) (
        "😂", "🤣", "😅",
        "Smash that like button if you laughed — my ego depends on it!",
        "#" # sanitizeHashtag(topic) # " #Funny #Comedy #Humor #Laughing"
      );
      case (#inspirational) (
        "🌟", "💪", "🚀",
        "Share this with someone who needs to hear it today. Together we grow!",
        "#" # sanitizeHashtag(topic) # " #Motivation #Inspiration #Growth #Mindset"
      );
      case (#clickbait) (
        "🔥", "😱", "💥",
        "LIKE and SUBSCRIBE so you never miss our next jaw-dropping video!",
        "#" # sanitizeHashtag(topic) # " #Viral #MustWatch #Trending #Shocking"
      );
    };

    [
      emoji1 # " In this video, we explore everything about " # topic # ". Whether you're just getting started or looking to level up, this content has something for everyone. " # emoji2 # "\n\n" # cta # "\n\n" # hashtags,

      "Welcome back! Today we're diving deep into " # topic # ". " # emoji2 # " This is something I've been wanting to cover for a while, and I'm excited to finally share it with you.\n\n" # emoji3 # " Timestamps:\n00:00 - Introduction\n02:30 - Key Concepts\n08:00 - Practical Tips\n14:00 - Final Thoughts\n\n" # cta # "\n\n" # hashtags,

      emoji3 # " Everything you need to know about " # topic # " — covered in this video! We break it down step by step so you can take action right away. " # emoji1 # "\n\nIf you found this helpful, please share it with a friend who's also into " # topic # ".\n\n" # cta # "\n\n" # hashtags,
    ];
  };
};
