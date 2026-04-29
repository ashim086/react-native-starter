import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { useState } from "react";
import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";

import { sleep } from "../../utils";

type MediaItem =
  | { type: "image"; uri: string }
  | { type: "video"; uri: string; thumbnail: string };

type Post = {
  id: string;
  username: string;
  content: string;
  time: string;
  media?: MediaItem;
};

const StyledSafeAreaView = styled(SafeAreaView);

const MOCK_POSTS: Post[] = [
  {
    id: "1",
    username: "alex_dev",
    content: "Just shipped a new feature 🚀 Really happy with how it turned out!",
    time: "2m ago",
    media: {
      type: "image",
      uri: "https://picsum.photos/seed/post1/600/400",
    },
  },
  {
    id: "2",
    username: "sarah_design",
    content: "Working on some new UI concepts. Minimalism is underrated.",
    time: "15m ago",
  },
  {
    id: "3",
    username: "mark_photo",
    content: "Golden hour shots from the weekend. Nature is incredible.",
    time: "1h ago",
    media: {
      type: "video",
      uri: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      thumbnail: "https://picsum.photos/seed/post3/600/400",
    },
  },
  {
    id: "4",
    username: "priya_codes",
    content: "React Native + Tailwind is such a good combo for moving fast.",
    time: "3h ago",
    media: {
      type: "image",
      uri: "https://picsum.photos/seed/post4/600/400",
    },
  },
  {
    id: "5",
    username: "jordan_ux",
    content: "Reminder: good UX is invisible. If users notice it, something went wrong.",
    time: "5h ago",
    media: {
      type: "video",
      uri: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnail: "https://picsum.photos/seed/post5/600/400",
    },
  },
  {
    id: "6",
    username: "nina_writes",
    content: "Finished the first draft of my article on async patterns. Feedback welcome!",
    time: "8h ago",
    media: {
      type: "image",
      uri: "https://picsum.photos/seed/post6/600/400",
    },
  },
];

async function fetchPosts(): Promise<Post[]> {
  await sleep(600);
  return MOCK_POSTS;
}

function VideoPost({ uri, thumbnail }: { uri: string; thumbnail: string }) {
  const [playing, setPlaying] = useState(false);

  const player = useVideoPlayer(uri, (p) => {
    p.muted = true;
    p.loop = true;
  });

  function toggle() {
    if (playing) {
      player.pause();
    } else {
      player.play();
    }
    setPlaying((v) => !v);
  }

  return (
    <Pressable onPress={toggle} className="w-full aspect-video mt-2 rounded-xl overflow-hidden bg-black">
      {playing ? (
        <VideoView
          player={player}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
          nativeControls={false}
        />
      ) : (
        <View className="w-full h-full">
          <Image
            source={{ uri: thumbnail }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
          <View className="absolute inset-0 items-center justify-center">
            <View className="w-14 h-14 rounded-full bg-black/50 items-center justify-center">
              <Text className="text-white text-2xl ml-1">▶</Text>
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
}

function PostCard({ item }: { item: Post }) {
  return (
    <View className="px-4 py-3 border-b border-gray-100">
      <View className="flex-row items-center mb-2">
        <View className="w-9 h-9 rounded-full bg-indigo-100 items-center justify-center mr-2">
          <Text className="text-indigo-500 font-bold text-sm">
            {item.username[0].toUpperCase()}
          </Text>
        </View>
        <View>
          <Text className="font-semibold text-gray-900 text-sm">{item.username}</Text>
          <Text className="text-gray-400 text-xs">{item.time}</Text>
        </View>
      </View>

      <Text className="text-gray-800 text-sm leading-5 mb-1">{item.content}</Text>

      {item.media?.type === "image" && (
        <Image
          source={{ uri: item.media.uri }}
          style={{ width: "100%", aspectRatio: 3 / 2, borderRadius: 12, marginTop: 8 }}
          contentFit="cover"
        />
      )}

      {item.media?.type === "video" && (
        <VideoPost uri={item.media.uri} thumbnail={item.media.thumbnail} />
      )}
    </View>
  );
}

export default function HomeScreen() {
  const { data: posts = [], isFetching, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  return (
    <StyledSafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        className="flex-1"
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 32 }}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        renderItem={({ item }) => <PostCard item={item} />}
      />
    </StyledSafeAreaView>
  );
}
