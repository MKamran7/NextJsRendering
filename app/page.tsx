import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div style={{marginTop: 10}} className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
         Hello. This is blog about IT.
        </div>
        
        <div className="articles">

           <div  className="article1" style={{marginTop: 10}}>
         <h1>Article 1</h1>
         <p>Donec congue libero quis quam faucibus volutpat. Curabitur quis facilisis erat. Quisque at neque in odio cursus commodo vitae non risus. Phasellus rutrum arcu eu nisi suscipit finibus. Nullam convallis laoreet orci, quis commodo orci imperdiet non. Praesent id porttitor quam, id egestas ex. Mauris accumsan urna eget dolor commodo, vitae commodo urna rhoncus. Phasellus quis nunc pharetra, facilisis neque eu, pharetra quam. Fusce porttitor metus et vehicula congue. Maecenas hendrerit, felis vitae tristique dictum, libero augue sagittis risus, eu aliquet lorem ipsum eu nulla. Nulla id augue et ex mollis dapibus sit amet pellentesque elit. Fusce lacinia magna non mi egestas tempus. Donec in nisl aliquam lectus rutrum eleifend. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Ut a turpis quis arcu sollicitudin commodo eu nec justo. Quisque libero metus, rutrum finibus faucibus a, ornare dapibus arcu.</p>
        </div>

        <div style={{marginTop: 10}}  className="article2">
         <h1>Article 2</h1>
         <p>Praesent at interdum orci. Sed non maximus mauris. Sed congue nec odio quis suscipit. Aliquam scelerisque neque purus, in tempor magna finibus vel. Curabitur ante sapien, consequat vitae justo id, euismod ornare odio. Suspendisse in leo sit amet sem bibendum tincidunt. In hac habitasse platea dictumst. Aenean rutrum diam vel justo aliquam semper. Nullam fermentum ligula eu lacus vulputate laoreet. In hac habitasse platea dictumst.</p>       
        </div>

        <div style={{marginTop: 10}}  className="article3">
         <h1>Article 3</h1>
         <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam a rutrum nunc. Donec at sapien sit amet ipsum efficitur mattis non ut mi. Vivamus ut purus fermentum, porttitor enim id, ullamcorper justo. Praesent tempus est quis nunc tempus, ac ultrices mi suscipit. Aliquam fermentum ac magna in cursus. Suspendisse vel odio sed tellus porttitor fringilla. In et tellus a lorem vulputate fringilla hendrerit eget orci. Duis vestibulum nibh in tincidunt dapibus. Duis nec felis sed lectus gravida blandit vel a nulla. Morbi egestas lacus vel odio tempor pulvinar. In eu sodales urna. Donec dignissim enim metus, a ullamcorper tellus finibus at. Vestibulum dui erat, tempor in tristique vel, hendrerit in tortor. Morbi metus eros, mattis nec dui eget, pellentesque pharetra mauris. Sed sit amet nisi ex. Mauris enim enim, ullamcorper a suscipit ac, imperdiet sit amet augue.</p>  
        </div>
        
        </div>

        <div style={{marginTop: 10}} className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
