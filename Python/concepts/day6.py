import asyncio

async def race():
    await asyncio.sleep(2)
    return "gotted"
async def r():
    a=await race()
    print(a)
asyncio.run(r())