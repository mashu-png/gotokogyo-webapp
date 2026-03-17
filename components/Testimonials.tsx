// components/Testimonials.tsx

export default function Testimonials() {
    const ViewObjects = {
        Sectiontitle:"お客様の声",
        consumerTitle:["「丁寧で安心できる施工でした！」","「またお願いしたいと思います。」"],
        consumerText:[`
            自宅の壁の補修工事を頼みました！
            資料請求の時点でも人相がよくこの業者に頼みたいと思い
            後藤興行さんに依頼しました。

            丁寧な施工で事後対応もしっかりしていました！
            この度は、ありがとうございました！
        
        `,
        `
            自宅の屋根の補修工事を頼みました！
            資料請求の時点でも人相がよくこの業者に頼みたいと思い
            後藤興行さんに依頼しました。

            丁寧な施工で事後対応もしっかりしていました！
            この度は、ありがとうございました！
        `],
    }


  return (
    <section className=" bg-gray-100 text-black p-20">
        <div className="px-6 text-center">
            <div className="flex justify-center items-center m-5 mb-10 shadow shadow-amber-200">
                <h2 className="text-5xl font-bold">{ViewObjects.Sectiontitle}</h2>
            </div>
        </div>
        <div className="inline-flex itemns-center justify-between mx-auto container">
            <div className="border-black border h-50 text-center pt-5">
                <h1 className="font-bold text-2xl">{ViewObjects.consumerTitle[0]}</h1>
                <div className="flex-col mt-5 m-2.5 p-2.5">
                    <p>{ViewObjects.consumerText[0]}</p>
                </div>
            </div>
            <div className="border-black border h-50 text-center pt-5">
                <h1 className="font-bold text-2xl">{ViewObjects.consumerTitle[1]}</h1>
                <div className="flex-col mt-5 m-2.5 p-2.5">
                    <p>{ViewObjects.consumerText[0]}</p>
                </div>
            </div>
        </div>
    </section>
  );
}