"use client";

const FlagCounter = () => {
  return (
    <div className="flex flex-col items-center space-y-6 mt-6 mb-6">
      
      <div className="flex flex-wrap justify-center items-center gap-6">
        {/* First Flag Counter */}
        <a href="https://info.flagcounter.com/0KtT">
          <img
            src="https://s05.flagcounter.com/count2/0KtT/bg_FFFFFF/txt_000000/border_CCCCCC/columns_4/maxflags_20/viewers_0/labels_0/pageviews_0/flags_0/percent_0/"
            alt="Flag Counter 1"
            className="border border-gray-300 shadow-lg rounded-md"
          />
        </a>

        {/* Second Flag Counter */}
        <a href="https://info.flagcounter.com/7bJq">
          <img
            src="https://s05.flagcounter.com/count2_US/7bJq/bg_FFFFFF/txt_000000/border_CCCCCC/columns_4/maxflags_12/viewers_0/labels_0/pageviews_0/flags_0/percent_0/"
            alt="Flag Counter 2"
            className="border border-gray-300 shadow-lg rounded-md"
          />
        </a>

        {/* Third Flag Counter */}
        <a href="http://s05.flagcounter.com/more/FR">
          <img
            src="https://s05.flagcounter.com/count2_CA/FR/bg_FFFFFF/txt_000000/border_CCCCCC/columns_4/maxflags_12/viewers_0/labels_0/pageviews_0/flags_0/percent_0/"
            alt="Flag Counter 3"
            className="border border-gray-300 shadow-lg rounded-md"
          />
        </a>
      </div>
    </div>
  );
};

export default FlagCounter;
