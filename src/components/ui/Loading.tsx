function Loading({ progress }: { progress: number }) {
  return (
    <div className="w-screen h-screen place-content-center place-items-center relative">
      <label
        htmlFor="loading"
        className="font-bold text-4xl text-(--clr-text-80) absolute top-[50%] left-[50%]"
        style={{ translate: "-50% -50%" }}
      >
        {progress}%
      </label>
      <div
        id="loading"
        className="w-40 aspect-square rounded-full grid place-items-center before:w-30 before:h-30 before:rounded-full before:bg-(--clr-bg-100)"
        style={{
          background: `conic-gradient(var(--clr-text-20) ${progress}%, var(--clr-text-80) 0%)`,
        }}
      ></div>
    </div>
  );
}

export default Loading;
